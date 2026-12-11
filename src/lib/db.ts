import { Pool, type QueryResultRow } from "pg";

/**
 * One lazily-created pool per server instance. Nothing connects at build time —
 * a build with no DATABASE_URL must still succeed.
 */
let pool: Pool | null = null;
let schemaReady: Promise<void> | null = null;

export function databaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

function getPool(): Pool | null {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  if (!pool) {
    const local = /(?:^|@)(?:localhost|127\.0\.0\.1)(?::|\/)/.test(url);
    pool = new Pool({
      connectionString: url,
      max: 3,
      // Neon and Vercel Postgres both terminate TLS with a managed certificate.
      ssl: local ? undefined : { rejectUnauthorized: false },
    });
  }
  return pool;
}

// A freshly created Neon project has no tables. Apply the schema once, lazily,
// on the first real query so the account API cannot 500 on "relation does not
// exist". CREATE ... IF NOT EXISTS keeps this idempotent across cold starts.
// Kept in source (not read from db/schema.sql at runtime) because a serverless
// bundle is not guaranteed to ship that file.
const SCHEMA_DDL = `
create table if not exists users (
  id uuid primary key,
  email text not null,
  email_normalized text not null unique,
  password_hash text,
  clerk_user_id text unique,
  name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists sessions (
  token_hash text primary key,
  user_id uuid not null references users(id) on delete cascade,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);
create index if not exists sessions_user_idx on sessions(user_id);
create index if not exists sessions_expiry_idx on sessions(expires_at);
create table if not exists password_resets (
  token_hash text primary key,
  user_id uuid not null references users(id) on delete cascade,
  expires_at timestamptz not null,
  used_at timestamptz,
  created_at timestamptz not null default now()
);
create table if not exists orders (
  id uuid primary key,
  user_id uuid references users(id) on delete set null,
  email text not null,
  status text not null default 'paid',
  payment_method text,
  payment_ref text,
  subtotal_cents integer not null,
  shipping_cents integer not null,
  total_cents integer not null,
  currency text not null default 'USD',
  lines jsonb not null,
  created_at timestamptz not null default now()
);
create index if not exists orders_user_idx on orders(user_id, created_at desc);
create index if not exists orders_email_idx on orders(lower(email), created_at desc);
`;

function ensureSchema(p: Pool): Promise<void> {
  if (!schemaReady) {
    schemaReady = p.query(SCHEMA_DDL)
      .then(() => undefined)
      .catch((err) => {
        // A least-privilege DB user may be denied DDL. Do not block the real
        // query; surface any still-missing object through that query instead.
        console.error("[db] ensureSchema failed", err);
        schemaReady = null; // allow a retry on a later request / cold start
      });
  }
  return schemaReady;
}

export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  values: unknown[] = [],
): Promise<T[]> {
  const p = getPool();
  if (!p) throw new Error("DB_NOT_CONFIGURED");
  await ensureSchema(p);
  const result = await p.query<T>(text, values);
  return result.rows;
}
