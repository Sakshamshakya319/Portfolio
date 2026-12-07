import "server-only";
import { eq } from "drizzle-orm";
import type { AppDatabase } from "@/db/client";
import {
  siteSettings,
  type NewSiteSettingsRow,
  type SiteSettingsRow,
} from "@/db/schema/site-settings";

export const DEFAULT_SITE_SETTINGS_KEY = "default" as const;

/**
 * Fetches the active site settings record by key, or `null` if not yet initialized.
 */
export async function getSiteSettings(
  db: AppDatabase,
  key: string = DEFAULT_SITE_SETTINGS_KEY,
): Promise<SiteSettingsRow | null> {
  const rows = await db
    .select()
    .from(siteSettings)
    .where(eq(siteSettings.key, key))
    .limit(1);

  return rows[0] ?? null;
}

/**
 * Inserts or updates a site settings record using a parameterized upsert.
 */
export async function upsertSiteSettings(
  db: AppDatabase,
  input: NewSiteSettingsRow,
): Promise<SiteSettingsRow> {
  const rows = await db
    .insert(siteSettings)
    .values(input)
    .onConflictDoUpdate({
      target: siteSettings.key,
      set: {
        siteName: input.siteName,
        brandTagline: input.brandTagline,
        activeExperience: input.activeExperience,
        updatedAt: input.updatedAt,
      },
    })
    .returning();

  const saved = rows[0];
  if (!saved) {
    throw new Error("Failed to persist site settings row.");
  }

  return saved;
}
