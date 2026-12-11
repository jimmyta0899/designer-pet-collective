import { createHash, randomBytes, randomUUID, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { query } from "./db";

export const SESSION_COOKIE = "tc_session";
const SESSION_DAYS = 30;
const RESET_MINUTES = 60;

export type SessionUser = {
  id: string;
  email: string;
  name: string | null;
  clerk_user_id: string | null;
};

type UserRow = {
  id: string;
  email: string;
  name: string | null;
  clerk_user_id: string | null;
  password_hash: string | null;
};

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function validEmail(email: string): boolean {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
}

/** scrypt with a per-password salt; format keeps the parameters with the hash. */
export async function hashPassword(password: string): Promise<string> {
  const N = 16384;
  const r = 8;
  const p = 1;
  const salt = randomBytes(16);
  const key = scryptSync(password, salt, 64, { N, r, p }) as Buffer;
  return `scrypt$${N}$${r}$${p}$${salt.toString("hex")}$${key.toString("hex")}`;
}

export async function verifyPassword(password: string, stored: string | null): Promise<boolean> {
  if (!stored) return false;
  const parts = stored.split("$");
  if (parts.length !== 6 || parts[0] !== "scrypt") return false;
  const [, nRaw, rRaw, pRaw, saltHex, hashHex] = parts;
  const N = Number(nRaw);
  const r = Number(rRaw);
  const p = Number(pRaw);
  if (!Number.isFinite(N) || !Number.isFinite(r) || !Number.isFinite(p)) return false;
  const expected = Buffer.from(hashHex, "hex");
  const actual = scryptSync(password, Buffer.from(saltHex, "hex"), expected.length, { N, r, p }) as Buffer;
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

const tokenHash = (token: string) => createHash("sha256").update(token).digest("hex");

export async function findUserByEmail(email: string): Promise<UserRow | null> {
  const rows = await query<UserRow>(
    "select id, email, name, clerk_user_id, password_hash from users where email_normalized = $1 limit 1",
    [normalizeEmail(email)],
  );
  return rows[0] ?? null;
}

export async function createLocalUser(email: string, password: string, name?: string | null): Promise<UserRow> {
  const id = randomUUID();
  const hash = await hashPassword(password);
  const rows = await query<UserRow>(
    `insert into users (id, email, email_normalized, password_hash, name)
     values ($1, $2, $3, $4, $5)
     returning id, email, name, clerk_user_id, password_hash`,
    [id, email.trim(), normalizeEmail(email), hash, name?.trim() || null],
  );
  return rows[0];
}

export async function createSession(userId: string): Promise<void> {
  const token = randomBytes(32).toString("base64url");
  const expires = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  await query(
    "insert into sessions (token_hash, user_id, expires_at) values ($1, $2, $3)",
    [tokenHash(token), userId, expires],
  );
  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  });
}

export async function currentUser(): Promise<SessionUser | null> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const rows = await query<SessionUser>(
    `select u.id, u.email, u.name, u.clerk_user_id
       from sessions s join users u on u.id = s.user_id
      where s.token_hash = $1 and s.expires_at > now()
      limit 1`,
    [tokenHash(token)],
  );
  return rows[0] ?? null;
}

export async function destroySession(): Promise<void> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) await query("delete from sessions where token_hash = $1", [tokenHash(token)]);
  jar.set(SESSION_COOKIE, "", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 0 });
}

export async function issueResetToken(email: string): Promise<string | null> {
  const user = await findUserByEmail(email);
  if (!user) return null;
  const token = randomBytes(32).toString("base64url");
  const expires = new Date(Date.now() + RESET_MINUTES * 60 * 1000);
  await query(
    "insert into password_resets (token_hash, user_id, expires_at) values ($1, $2, $3)",
    [tokenHash(token), user.id, expires],
  );
  return token;
}

export async function consumeResetToken(token: string, newPassword: string): Promise<boolean> {
  const rows = await query<{ user_id: string }>(
    `update password_resets set used_at = now()
      where token_hash = $1 and used_at is null and expires_at > now()
      returning user_id`,
    [tokenHash(token)],
  );
  const row = rows[0];
  if (!row) return false;
  const hash = await hashPassword(newPassword);
  await query("update users set password_hash = $1, updated_at = now() where id = $2", [hash, row.user_id]);
  // Existing sessions stay valid; a reset does not silently sign other devices out.
  return true;
}

export async function emailResetLink(to: string, link: string): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.info(`[auth] password reset link for ${to}: ${link}`);
    return false;
  }
  const from = process.env.AUTH_EMAIL_FROM ?? "THE COMPLEXION <accounts@thecomplexion.com>";
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to,
      subject: "Reset your THE COMPLEXION password",
      text: `Use this link within 60 minutes to set a new password:\n\n${link}\n\nIf you did not ask for this, ignore the email.`,
    }),
  });
  return res.ok;
}

export async function ensureClerkUser(clerkUserId: string, email: string | null, name: string | null): Promise<SessionUser | null> {
  if (!email) {
    const byId = await query<SessionUser>(
      "select id, email, name, clerk_user_id from users where clerk_user_id = $1 limit 1",
      [clerkUserId],
    );
    return byId[0] ?? null;
  }
  // Merge by email first: a person who registered locally keeps the same row
  // (and therefore the same order history) when they later sign in with Clerk.
  const rows = await query<SessionUser>(
    `insert into users (id, email, email_normalized, clerk_user_id, name, updated_at)
     values ($1, $2, $3, $4, $5, now())
     on conflict (email_normalized) do update
       set clerk_user_id = excluded.clerk_user_id,
           name = coalesce(users.name, excluded.name),
           updated_at = now()
     returning id, email, name, clerk_user_id`,
    [randomUUID(), email.trim(), normalizeEmail(email), clerkUserId, name?.trim() || null],
  );
  return rows[0] ?? null;
}

export async function findUserByClerkId(clerkUserId: string): Promise<SessionUser | null> {
  const rows = await query<SessionUser>(
    "select id, email, name, clerk_user_id from users where clerk_user_id = $1 limit 1",
    [clerkUserId],
  );
  return rows[0] ?? null;
}
