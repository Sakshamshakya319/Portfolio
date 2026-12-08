import "server-only";
import type { NeonQueryFunction } from "@neondatabase/serverless";
import type { CmsSiteProfile } from "@/lib/cms/types";
import { recordCmsActivity } from "./activity";
import { ensureCmsSchema } from "./schema";

function mapProfileRow(row: Record<string, unknown>): CmsSiteProfile {
  return {
    fullName: String(row.full_name ?? "Saksham Shakya"),
    brandName: String(row.brand_name ?? "Always Building"),
    studioName: String(row.studio_name ?? "Portfolio Studio"),
    roleTitle: String(row.role_title ?? ""),
    tagline: String(row.tagline ?? ""),
    bio: String(row.bio ?? ""),
    nowSummary: String(row.now_summary ?? ""),
    contactEmail: String(row.contact_email ?? ""),
    locationLabel: String(row.location_label ?? ""),
    availabilityLabel: String(row.availability_label ?? ""),
    defaultSeoTitle: String(row.default_seo_title ?? ""),
    defaultSeoDescription: String(row.default_seo_description ?? ""),
    defaultOgImageKey:
      typeof row.default_og_image_key === "string" ? row.default_og_image_key : null,
    editorCompactSidebar: row.editor_compact_sidebar === true,
    updatedAt:
      row.updated_at instanceof Date
        ? row.updated_at.toISOString()
        : String(row.updated_at ?? new Date().toISOString()),
  };
}

export async function getCmsSiteProfile(
  sql: NeonQueryFunction<false, false>,
): Promise<CmsSiteProfile> {
  await ensureCmsSchema(sql);
  const rows = await sql.query(
    `SELECT full_name, brand_name, studio_name, role_title, tagline, bio,
            now_summary, contact_email, location_label, availability_label,
            default_seo_title, default_seo_description, default_og_image_key,
            editor_compact_sidebar, updated_at
     FROM public.cms_site_profile
     WHERE id = 1 LIMIT 1`,
  );
  return mapProfileRow((rows[0] ?? {}) as Record<string, unknown>);
}

export type UpdateSiteProfileInput = Partial<{
  fullName: string;
  brandName: string;
  studioName: string;
  roleTitle: string;
  tagline: string;
  bio: string;
  nowSummary: string;
  contactEmail: string;
  locationLabel: string;
  availabilityLabel: string;
  defaultSeoTitle: string;
  defaultSeoDescription: string;
  defaultOgImageKey: string | null;
  editorCompactSidebar: boolean;
}>;

export async function updateCmsSiteProfile(
  sql: NeonQueryFunction<false, false>,
  patch: UpdateSiteProfileInput,
  actor: Readonly<{ id: string; name: string }>,
): Promise<CmsSiteProfile> {
  const current = await getCmsSiteProfile(sql);

  const rows = await sql.query(
    `UPDATE public.cms_site_profile
     SET full_name = $1,
         brand_name = $2,
         studio_name = $3,
         role_title = $4,
         tagline = $5,
         bio = $6,
         now_summary = $7,
         contact_email = $8,
         location_label = $9,
         availability_label = $10,
         default_seo_title = $11,
         default_seo_description = $12,
         default_og_image_key = $13,
         editor_compact_sidebar = $14,
         updated_at = NOW()
     WHERE id = 1
     RETURNING full_name, brand_name, studio_name, role_title, tagline, bio,
               now_summary, contact_email, location_label, availability_label,
               default_seo_title, default_seo_description, default_og_image_key,
               editor_compact_sidebar, updated_at`,
    [
      (patch.fullName ?? current.fullName).trim().slice(0, 120),
      (patch.brandName ?? current.brandName).trim().slice(0, 120),
      (patch.studioName ?? current.studioName).trim().slice(0, 120),
      (patch.roleTitle ?? current.roleTitle).trim().slice(0, 200),
      (patch.tagline ?? current.tagline).trim().slice(0, 300),
      (patch.bio ?? current.bio).trim().slice(0, 2000),
      (patch.nowSummary ?? current.nowSummary).trim().slice(0, 1200),
      (patch.contactEmail ?? current.contactEmail).trim().slice(0, 180),
      (patch.locationLabel ?? current.locationLabel).trim().slice(0, 120),
      (patch.availabilityLabel ?? current.availabilityLabel).trim().slice(0, 200),
      (patch.defaultSeoTitle ?? current.defaultSeoTitle).trim().slice(0, 160),
      (patch.defaultSeoDescription ?? current.defaultSeoDescription).trim().slice(0, 320),
      patch.defaultOgImageKey !== undefined ? patch.defaultOgImageKey : current.defaultOgImageKey,
      patch.editorCompactSidebar ?? current.editorCompactSidebar,
    ],
  );

  const updated = mapProfileRow(rows[0] as Record<string, unknown>);
  await recordCmsActivity(sql, {
    actorId: actor.id,
    actorName: actor.name,
    action: "updated_site_profile",
    entityType: "profile",
    entityId: "site-profile",
    entityTitle: updated.studioName,
  });

  return updated;
}
