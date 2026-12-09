import "server-only";
import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";

export type NeonAdminUserRecord = Readonly<{
  id: string;
  email: string;
  name: string;
  role: string | null;
  emailVerified: boolean;
}>;

/**
 * Resolves the Neon Serverless Postgres connection string without logging secrets.
 */
export function resolveNeonDatabaseUrl(
  env: Record<string, string | undefined> = process.env,
): string {
  const raw = env.neon_db?.trim() || env.DATABASE_URL?.trim();
  if (!raw || !raw.startsWith("postgres")) {
    const message = "Missing or invalid Neon PostgreSQL connection string (`neon_db`).";
    throw new AppError({
      code: ERROR_CODES.INVALID_CONFIGURATION,
      publicMessage: "Database configuration is incomplete.",
      internalMessage: message,
    });
  }
  return raw;
}

/**
 * Creates a fetch-based Neon Serverless Postgres SQL client compatible with Node.js and edge workers.
 */
export function createNeonSqlClient(connectionString = resolveNeonDatabaseUrl()): NeonQueryFunction<false, false> {
  return neon(connectionString);
}

/**
 * Looks up a verified administrator user inside the Neon Auth `neon_auth."user"` table.
 */
export async function findVerifiedNeonAdminByEmail(
  sql: NeonQueryFunction<false, false>,
  email: string,
): Promise<NeonAdminUserRecord | null> {
  const normalizedEmail = email.trim().toLowerCase();
  if (!normalizedEmail) {
    return null;
  }

  let rows: Record<string, unknown>[];
  try {
    rows = await sql.query(
      'SELECT id::text AS id, email, name, role, "emailVerified" FROM neon_auth."user" WHERE lower(email) = $1 LIMIT 1',
      [normalizedEmail],
    );
  } catch (cause) {
    const postgresCode = getSafePostgresErrorCode(cause);
    throw new AppError({
      code: ERROR_CODES.SERVICE_UNAVAILABLE,
      publicMessage: "Administrative directory is temporarily unreachable. Please try again shortly.",
      internalMessage: postgresCode
        ? `Neon SQL admin lookup query failed (PostgreSQL ${postgresCode}).`
        : "Neon SQL admin lookup query failed (driver or connection error).",
      cause,
    });
  }

  const row = rows[0] as Partial<NeonAdminUserRecord> | undefined;
  if (!row || typeof row.id !== "string" || typeof row.email !== "string") {
    return null;
  }

  if (row.role !== "admin" || row.emailVerified !== true) {
    return null;
  }

  return {
    id: row.id,
    email: row.email,
    name: typeof row.name === "string" ? row.name : "Admin",
    role: row.role,
    emailVerified: row.emailVerified,
  };
}

function getSafePostgresErrorCode(error: unknown): string | null {
  if (!error || typeof error !== "object" || !("code" in error)) {
    return null;
  }

  const code = error.code;
  return typeof code === "string" && /^[0-9A-Z]{5}$/.test(code) ? code : null;
}
