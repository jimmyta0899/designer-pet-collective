import { Pool, type QueryResultRow } from "pg";

/**
 * One lazily-created pool per server instance. Nothing connects at build time —
 * a build with no DATABASE_URL must still succeed.
 */
let pool: Pool | null = null;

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

export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  values: unknown[] = [],
): Promise<T[]> {
  const p = getPool();
  if (!p) throw new Error("DB_NOT_CONFIGURED");
  const result = await p.query<T>(text, values);
  return result.rows;
}
