import "server-only";
import type { NeonQueryFunction } from "@neondatabase/serverless";
import type {
  CmsResumeVersion,
  ResumeProfessionalData,
  ResumeStatus,
} from "@/lib/cms/types";
import { normalizeResumeProfessionalData, safeResumeDocumentTitle } from "@/lib/cms/resume";
import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";
import { recordCmsActivity } from "./activity";
import { ensureCmsSchema } from "./schema";

const RESUME_KEY_PATTERN = /^resume\/[0-9a-f-]{36}\.pdf$/i;

function dateString(value: unknown): string {
  return value instanceof Date ? value.toISOString() : String(value ?? "");
}

function mapVersion(row: Record<string, unknown>): CmsResumeVersion {
  const rawStatus = String(row.status);
  const status: ResumeStatus = rawStatus === "published" || rawStatus === "archived" ? rawStatus : "draft";
  return {
    id: String(row.id),
    mediaKey: String(row.media_key),
    originalFilename: String(row.filename ?? "Résumé.pdf"),
    title: String(row.title ?? "Résumé"),
    sizeBytes: Number(row.size_bytes ?? 0),
    version: Number(row.version ?? 0),
    status,
    createdAt: dateString(row.created_at),
    updatedAt: dateString(row.updated_at),
    publishedAt: row.published_at ? dateString(row.published_at) : null,
  };
}

const VERSION_SELECT = `SELECT v.id::text AS id, v.media_key, m.filename, m.size_bytes,
  v.title, v.version, v.status, v.created_at, v.updated_at, v.published_at
  FROM public.cms_resume_versions v
  JOIN public.cms_media m ON m.key = v.media_key`;

export async function getResumeProfessionalData(
  sql: NeonQueryFunction<false, false>,
): Promise<ResumeProfessionalData> {
  await ensureCmsSchema(sql);
  const rows = await sql.query(
    "SELECT resume_professional_data FROM public.cms_site_profile WHERE id = 1 LIMIT 1",
  );
  const value = (rows[0] as Record<string, unknown> | undefined)?.resume_professional_data;
  const parsed = typeof value === "string" ? JSON.parse(value) as unknown : value;
  return normalizeResumeProfessionalData(parsed);
}

export async function updateResumeProfessionalData(
  sql: NeonQueryFunction<false, false>,
  input: unknown,
  actor: Readonly<{ id: string; name: string }>,
): Promise<ResumeProfessionalData> {
  const data = normalizeResumeProfessionalData(input);
  await ensureCmsSchema(sql);
  await sql.query(
    `UPDATE public.cms_site_profile SET resume_professional_data = $1::jsonb, updated_at = NOW()
     WHERE id = 1`,
    [JSON.stringify(data)],
  );
  await recordCmsActivity(sql, {
    actorId: actor.id,
    actorName: actor.name,
    action: "updated_resume_profile",
    entityType: "profile",
    entityId: "site-profile",
    entityTitle: "Professional résumé information",
  });
  return data;
}

export async function listResumeVersions(
  sql: NeonQueryFunction<false, false>,
): Promise<CmsResumeVersion[]> {
  await ensureCmsSchema(sql);
  const rows = await sql.query(`${VERSION_SELECT} ORDER BY v.version DESC`);
  return rows.map((row) => mapVersion(row as Record<string, unknown>));
}

export async function getPublishedResume(
  sql: NeonQueryFunction<false, false>,
): Promise<CmsResumeVersion | null> {
  await ensureCmsSchema(sql);
  const rows = await sql.query(`${VERSION_SELECT} WHERE v.status = 'published' LIMIT 1`);
  return rows[0] ? mapVersion(rows[0] as Record<string, unknown>) : null;
}

export async function createResumeDraft(
  sql: NeonQueryFunction<false, false>,
  input: Readonly<{ mediaKey: string; title: string; actor: { id: string; name: string } }>,
): Promise<CmsResumeVersion> {
  await ensureCmsSchema(sql);
  const title = safeResumeDocumentTitle(input.title);
  if (!RESUME_KEY_PATTERN.test(input.mediaKey) || !title) {
    throw new AppError({
      code: ERROR_CODES.VALIDATION_ERROR,
      publicMessage: "Choose a document title and upload a valid résumé PDF.",
      internalMessage: "Invalid resume key/title supplied to createResumeDraft.",
    });
  }
  const id = crypto.randomUUID();
  const rows = await sql.query(
    `INSERT INTO public.cms_resume_versions (id, media_key, title, version, status, uploaded_by)
     SELECT $1::uuid, m.key, $2, nextval('public.cms_resume_version_seq'),
            'draft', $3
     FROM public.cms_media m
     WHERE m.key = $4 AND m.content_type = 'application/pdf' AND m.kind = 'document'
       AND m.size_bytes BETWEEN 1 AND 10485760
     RETURNING id::text AS id, media_key, title, version, status, created_at, updated_at, published_at,
       (SELECT filename FROM public.cms_media WHERE key = media_key) AS filename,
       (SELECT size_bytes FROM public.cms_media WHERE key = media_key) AS size_bytes`,
    [id, title, input.actor.id, input.mediaKey],
  );
  if (!rows[0]) {
    throw new AppError({
      code: ERROR_CODES.VALIDATION_ERROR,
      publicMessage: "The uploaded PDF could not be verified. Please upload it again.",
      internalMessage: `No verified CMS PDF exists for resume key ${input.mediaKey}.`,
    });
  }
  const version = mapVersion(rows[0] as Record<string, unknown>);
  await recordCmsActivity(sql, {
    actorId: input.actor.id,
    actorName: input.actor.name,
    action: "created_resume_draft",
    entityType: "resume",
    entityId: version.id,
    entityTitle: version.title,
  });
  return version;
}

export async function publishResumeVersion(
  sql: NeonQueryFunction<false, false>,
  id: string,
  actor: Readonly<{ id: string; name: string }>,
): Promise<CmsResumeVersion> {
  await ensureCmsSchema(sql);
  const rows = await sql.query(
    `WITH target AS MATERIALIZED (
       SELECT id FROM public.cms_resume_versions WHERE id = $1::uuid AND status IN ('draft', 'archived')
     ), archived AS (
       UPDATE public.cms_resume_versions SET status = 'archived', updated_at = NOW()
       WHERE status = 'published' AND EXISTS (SELECT 1 FROM target)
       RETURNING id
     )
     UPDATE public.cms_resume_versions v
     SET status = 'published', published_at = NOW(), updated_at = NOW()
     FROM target t
     WHERE v.id = t.id
     RETURNING v.id::text AS id, v.media_key, v.title, v.version, v.status, v.created_at,
       v.updated_at, v.published_at,
       (SELECT filename FROM public.cms_media WHERE key = v.media_key) AS filename,
       (SELECT size_bytes FROM public.cms_media WHERE key = v.media_key) AS size_bytes`,
    [id],
  );
  if (!rows[0]) {
    throw new AppError({
      code: ERROR_CODES.NOT_FOUND,
      publicMessage: "This résumé version is no longer available to publish.",
      internalMessage: `Résumé version ${id} was not draft/archived.`,
    });
  }
  const version = mapVersion(rows[0] as Record<string, unknown>);
  await recordCmsActivity(sql, {
    actorId: actor.id,
    actorName: actor.name,
    action: "published_resume",
    entityType: "resume",
    entityId: version.id,
    entityTitle: version.title,
  });
  return version;
}

export async function deleteResumeVersion(
  sql: NeonQueryFunction<false, false>,
  id: string,
  actor: Readonly<{ id: string; name: string }>,
): Promise<string> {
  await ensureCmsSchema(sql);
  const rows = await sql.query(
    `DELETE FROM public.cms_resume_versions WHERE id = $1::uuid AND status <> 'published'
     RETURNING media_key, title`,
    [id],
  );
  if (!rows[0]) {
    throw new AppError({
      code: ERROR_CODES.NOT_FOUND,
      publicMessage: "The active résumé cannot be deleted, or this version no longer exists.",
      internalMessage: `Résumé version ${id} was missing or published during deletion.`,
    });
  }
  const row = rows[0] as Record<string, unknown>;
  const mediaKey = String(row.media_key);
  await sql.query("DELETE FROM public.cms_media WHERE key = $1", [mediaKey]);
  await recordCmsActivity(sql, {
    actorId: actor.id,
    actorName: actor.name,
    action: "deleted_resume_version",
    entityType: "resume",
    entityId: id,
    entityTitle: String(row.title ?? "Résumé version"),
  });
  return mediaKey;
}

export async function getResumeVersionById(
  sql: NeonQueryFunction<false, false>,
  id: string,
): Promise<CmsResumeVersion | null> {
  await ensureCmsSchema(sql);
  const rows = await sql.query(`${VERSION_SELECT} WHERE v.id = $1::uuid LIMIT 1`, [id]);
  return rows[0] ? mapVersion(rows[0] as Record<string, unknown>) : null;
}
