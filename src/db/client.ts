import "server-only";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { drizzle, type DrizzleD1Database } from "drizzle-orm/d1";
import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";
import * as schema from "./schema";

export type AppDatabase = DrizzleD1Database<typeof schema> & {
  $client: D1Database;
};

/**
 * Wraps a Cloudflare D1 binding in a strongly typed Drizzle ORM client.
 */
export function createDrizzleClient(database: D1Database): AppDatabase {
  return drizzle(database, { schema });
}

function isD1Database(value: unknown): value is D1Database {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as Partial<D1Database>).prepare === "function" &&
    typeof (value as Partial<D1Database>).batch === "function"
  );
}

/**
 * Resolves the Cloudflare D1 `DB` binding from the active OpenNext request context.
 */
export async function getD1Binding(): Promise<D1Database> {
  let context: Awaited<ReturnType<typeof getCloudflareContext>>;
  try {
    context = await getCloudflareContext({ async: true });
  } catch (cause) {
    throw new AppError({
      code: ERROR_CODES.SERVICE_UNAVAILABLE,
      publicMessage: "Database service is temporarily unavailable.",
      internalMessage: "Cloudflare request context could not be resolved.",
      cause,
    });
  }

  const binding = context.env?.DB;
  if (!isD1Database(binding)) {
    throw new AppError({
      code: ERROR_CODES.SERVICE_UNAVAILABLE,
      publicMessage: "Database service is temporarily unavailable.",
      internalMessage: "Cloudflare D1 binding `DB` is missing or invalid in worker environment.",
    });
  }

  return binding;
}

/**
 * Returns a request-scoped Drizzle ORM database client backed by Cloudflare D1.
 */
export async function getDb(): Promise<AppDatabase> {
  const binding = await getD1Binding();
  return createDrizzleClient(binding);
}
