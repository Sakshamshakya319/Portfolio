import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

/**
 * Foundational single-record runtime configuration stored in Cloudflare D1.
 */
export const siteSettings = sqliteTable("site_settings", {
  key: text("key").primaryKey(),
  siteName: text("site_name").notNull(),
  brandTagline: text("brand_tagline").notNull(),
  activeExperience: text("active_experience").notNull(),
  updatedAt: integer("updated_at", { mode: "number" }).notNull(),
});

export type SiteSettingsRow = typeof siteSettings.$inferSelect;
export type NewSiteSettingsRow = typeof siteSettings.$inferInsert;
