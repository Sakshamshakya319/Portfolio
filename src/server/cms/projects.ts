import "server-only";
import type { NeonQueryFunction } from "@neondatabase/serverless";
import { PORTFOLIO_PROJECTS } from "@/features/projects/data/projects";
import { isValidCmsSlug, slugifyCmsText } from "@/lib/cms/slug";
import type { CmsProjectRecord, ProjectStatus } from "@/lib/cms/types";
import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";
import { createNeonSqlClient } from "@/server/db/neon";
import { recordCmsActivity } from "./activity";
import { ensureCmsSchema } from "./schema";

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function parseStringArray(raw: unknown): string[] {
  if (!Array.isArray(raw)) {
    return [];
  }
  return raw
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
}

function mapProjectRow(row: Record<string, unknown>): CmsProjectRecord {
  const statusRaw = String(row.status ?? "published");
  const status: ProjectStatus =
    statusRaw === "draft" || statusRaw === "archived" ? statusRaw : "published";

  return {
    id: String(row.id),
    slug: String(row.slug ?? ""),
    title: String(row.title ?? ""),
    tagline: String(row.tagline ?? ""),
    category: String(row.category ?? "Web Platforms"),
    featured: row.featured === true,
    status,
    statusLabel: String(row.status_label ?? ""),
    role: String(row.role ?? ""),
    timeframe: String(row.timeframe ?? ""),
    previewImage: String(row.preview_image ?? ""),
    previewAlt: String(row.preview_alt ?? ""),
    previewCaption: String(row.preview_caption ?? ""),
    summary: String(row.summary ?? ""),
    problemStatement: String(row.problem_statement ?? ""),
    approach: String(row.approach ?? ""),
    highlights: parseStringArray(row.highlights),
    architectureNotes: parseStringArray(row.architecture_notes),
    stack: parseStringArray(row.stack),
    outcomeNote: String(row.outcome_note ?? ""),
    availabilityNote: String(row.availability_note ?? ""),
    revision: Number(row.revision ?? 1),
    createdAt:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : String(row.created_at ?? new Date().toISOString()),
    updatedAt:
      row.updated_at instanceof Date
        ? row.updated_at.toISOString()
        : String(row.updated_at ?? new Date().toISOString()),
  };
}

export async function listAdminProjects(
  sql: NeonQueryFunction<false, false>,
): Promise<CmsProjectRecord[]> {
  await ensureCmsSchema(sql);
  const rows = await sql.query(
    `SELECT id::text AS id, slug, title, tagline, category, featured, status, status_label,
            role, timeframe, preview_image, preview_alt, preview_caption,
            summary, problem_statement, approach, highlights, architecture_notes,
            stack, outcome_note, availability_note, revision, created_at, updated_at
     FROM public.cms_projects
     ORDER BY featured DESC, updated_at DESC`,
  );
  return rows.map((r) => mapProjectRow(r as Record<string, unknown>));
}

export async function getAdminProjectById(
  sql: NeonQueryFunction<false, false>,
  id: string,
): Promise<CmsProjectRecord | null> {
  if (!UUID_PATTERN.test(id.trim())) {
    return null;
  }
  await ensureCmsSchema(sql);
  const rows = await sql.query(
    `SELECT id::text AS id, slug, title, tagline, category, featured, status, status_label,
            role, timeframe, preview_image, preview_alt, preview_caption,
            summary, problem_statement, approach, highlights, architecture_notes,
            stack, outcome_note, availability_note, revision, created_at, updated_at
     FROM public.cms_projects
     WHERE id = $1::uuid LIMIT 1`,
    [id.trim()],
  );
  return rows[0] ? mapProjectRow(rows[0] as Record<string, unknown>) : null;
}

export type SaveProjectInput = Readonly<{
  title: string;
  slug?: string;
  tagline?: string;
  category?: string;
  featured?: boolean;
  status?: ProjectStatus;
  statusLabel?: string;
  role?: string;
  timeframe?: string;
  previewImage?: string;
  previewAlt?: string;
  previewCaption?: string;
  summary?: string;
  problemStatement?: string;
  approach?: string;
  highlights?: readonly string[];
  architectureNotes?: readonly string[];
  stack?: readonly string[];
  outcomeNote?: string;
  availabilityNote?: string;
  actorId: string;
  actorName: string;
}>;

export async function createAdminProject(
  sql: NeonQueryFunction<false, false>,
  input: SaveProjectInput,
): Promise<CmsProjectRecord> {
  await ensureCmsSchema(sql);

  const title = input.title.trim().slice(0, 180);
  if (!title) {
    throw new AppError({
      code: ERROR_CODES.VALIDATION_ERROR,
      publicMessage: "Project title is required.",
      internalMessage: "Missing project title on create.",
    });
  }

  let slug = input.slug?.trim() ? input.slug.trim().toLowerCase() : slugifyCmsText(title);
  if (!isValidCmsSlug(slug)) {
    throw new AppError({
      code: ERROR_CODES.VALIDATION_ERROR,
      publicMessage: "Project slug must use lowercase letters, numbers, and hyphens only.",
      internalMessage: `Invalid project slug: ${slug}`,
    });
  }

  const dup = await sql.query(
    "SELECT id::text AS id FROM public.cms_projects WHERE slug = $1 LIMIT 1",
    [slug],
  );
  if (dup.length > 0) {
    slug = `${slug}-${Date.now().toString(36).slice(-4)}`;
  }

  const status: ProjectStatus =
    input.status === "draft" || input.status === "archived" ? input.status : "published";

  const rows = await sql.query(
    `INSERT INTO public.cms_projects (
      id, slug, title, tagline, category, featured, status, status_label,
      role, timeframe, preview_image, preview_alt, preview_caption,
      summary, problem_statement, approach, highlights, architecture_notes,
      stack, outcome_note, availability_note
    ) VALUES (
      $1::uuid, $2, $3, $4, $5, $6, $7, $8,
      $9, $10, $11, $12, $13,
      $14, $15, $16, $17::jsonb, $18::jsonb,
      $19::jsonb, $20, $21
    ) RETURNING
      id::text AS id, slug, title, tagline, category, featured, status, status_label,
      role, timeframe, preview_image, preview_alt, preview_caption,
      summary, problem_statement, approach, highlights, architecture_notes,
      stack, outcome_note, availability_note, revision, created_at, updated_at`,
    [
      crypto.randomUUID(),
      slug,
      title,
      (input.tagline ?? "").trim().slice(0, 400),
      (input.category ?? "Web Platforms").trim().slice(0, 80),
      Boolean(input.featured),
      status,
      (input.statusLabel ?? "Active Project").trim().slice(0, 120),
      (input.role ?? "").trim().slice(0, 160),
      (input.timeframe ?? "").trim().slice(0, 120),
      (input.previewImage ?? "").trim().slice(0, 512),
      (input.previewAlt ?? "").trim().slice(0, 300),
      (input.previewCaption ?? "").trim().slice(0, 240),
      (input.summary ?? "").trim().slice(0, 2000),
      (input.problemStatement ?? "").trim().slice(0, 2000),
      (input.approach ?? "").trim().slice(0, 2000),
      JSON.stringify(parseStringArray(input.highlights ?? [])),
      JSON.stringify(parseStringArray(input.architectureNotes ?? [])),
      JSON.stringify(parseStringArray(input.stack ?? [])),
      (input.outcomeNote ?? "").trim().slice(0, 1000),
      (input.availabilityNote ?? "").trim().slice(0, 600),
    ],
  );

  const created = mapProjectRow(rows[0] as Record<string, unknown>);
  await recordCmsActivity(sql, {
    actorId: input.actorId,
    actorName: input.actorName,
    action: "created_project",
    entityType: "project",
    entityId: created.id,
    entityTitle: created.title,
  });

  return created;
}

export async function updateAdminProject(
  sql: NeonQueryFunction<false, false>,
  id: string,
  input: SaveProjectInput,
): Promise<CmsProjectRecord> {
  const existing = await getAdminProjectById(sql, id);
  if (!existing) {
    throw new AppError({
      code: ERROR_CODES.NOT_FOUND,
      publicMessage: "Project not found.",
      internalMessage: `Missing project ${id}.`,
    });
  }

  const title = input.title.trim().slice(0, 180);
  if (!title) {
    throw new AppError({
      code: ERROR_CODES.VALIDATION_ERROR,
      publicMessage: "Project title is required.",
      internalMessage: "Missing project title on update.",
    });
  }

  const slug = input.slug?.trim() ? input.slug.trim().toLowerCase() : existing.slug;
  if (!isValidCmsSlug(slug)) {
    throw new AppError({
      code: ERROR_CODES.VALIDATION_ERROR,
      publicMessage: "Project slug must use lowercase letters, numbers, and hyphens only.",
      internalMessage: `Invalid project slug: ${slug}`,
    });
  }

  const dup = await sql.query(
    "SELECT id::text AS id FROM public.cms_projects WHERE slug = $1 AND id <> $2::uuid LIMIT 1",
    [slug, existing.id],
  );
  if (dup.length > 0) {
    throw new AppError({
      code: ERROR_CODES.CONFLICT,
      publicMessage: "Another project already uses that slug.",
      internalMessage: `Duplicate project slug ${slug}.`,
    });
  }

  const status: ProjectStatus =
    input.status === "draft" || input.status === "archived" ? input.status : "published";

  const rows = await sql.query(
    `UPDATE public.cms_projects
     SET slug = $2,
         title = $3,
         tagline = $4,
         category = $5,
         featured = $6,
         status = $7,
         status_label = $8,
         role = $9,
         timeframe = $10,
         preview_image = $11,
         preview_alt = $12,
         preview_caption = $13,
         summary = $14,
         problem_statement = $15,
         approach = $16,
         highlights = $17::jsonb,
         architecture_notes = $18::jsonb,
         stack = $19::jsonb,
         outcome_note = $20,
         availability_note = $21,
         revision = revision + 1,
         updated_at = NOW()
     WHERE id = $1::uuid
     RETURNING
       id::text AS id, slug, title, tagline, category, featured, status, status_label,
       role, timeframe, preview_image, preview_alt, preview_caption,
       summary, problem_statement, approach, highlights, architecture_notes,
       stack, outcome_note, availability_note, revision, created_at, updated_at`,
    [
      existing.id,
      slug,
      title,
      (input.tagline ?? existing.tagline).trim().slice(0, 400),
      (input.category ?? existing.category).trim().slice(0, 80),
      input.featured ?? existing.featured,
      status,
      (input.statusLabel ?? existing.statusLabel).trim().slice(0, 120),
      (input.role ?? existing.role).trim().slice(0, 160),
      (input.timeframe ?? existing.timeframe).trim().slice(0, 120),
      (input.previewImage ?? existing.previewImage).trim().slice(0, 512),
      (input.previewAlt ?? existing.previewAlt).trim().slice(0, 300),
      (input.previewCaption ?? existing.previewCaption).trim().slice(0, 240),
      (input.summary ?? existing.summary).trim().slice(0, 2000),
      (input.problemStatement ?? existing.problemStatement).trim().slice(0, 2000),
      (input.approach ?? existing.approach).trim().slice(0, 2000),
      JSON.stringify(parseStringArray(input.highlights ?? existing.highlights)),
      JSON.stringify(parseStringArray(input.architectureNotes ?? existing.architectureNotes)),
      JSON.stringify(parseStringArray(input.stack ?? existing.stack)),
      (input.outcomeNote ?? existing.outcomeNote).trim().slice(0, 1000),
      (input.availabilityNote ?? existing.availabilityNote).trim().slice(0, 600),
    ],
  );

  const updated = mapProjectRow(rows[0] as Record<string, unknown>);
  await recordCmsActivity(sql, {
    actorId: input.actorId,
    actorName: input.actorName,
    action: "updated_project",
    entityType: "project",
    entityId: updated.id,
    entityTitle: updated.title,
  });

  return updated;
}

export async function deleteAdminProject(
  sql: NeonQueryFunction<false, false>,
  id: string,
  actor: Readonly<{ id: string; name: string }>,
): Promise<void> {
  const existing = await getAdminProjectById(sql, id);
  if (!existing) {
    throw new AppError({
      code: ERROR_CODES.NOT_FOUND,
      publicMessage: "Project not found.",
      internalMessage: `Delete failed: project ${id} not found.`,
    });
  }
  await sql.query("DELETE FROM public.cms_projects WHERE id = $1::uuid", [existing.id]);
  await recordCmsActivity(sql, {
    actorId: actor.id,
    actorName: actor.name,
    action: "deleted_project",
    entityType: "project",
    entityId: existing.id,
    entityTitle: existing.title,
  });
}

export async function listPublishedPublicProjects(): Promise<CmsProjectRecord[]> {
  if (!process.env.neon_db?.trim()) {
    return PORTFOLIO_PROJECTS.map((p) => ({
      id: `seed-${p.slug}`,
      slug: p.slug,
      title: p.title,
      tagline: p.tagline,
      category: p.category,
      featured: p.featured,
      status: "published",
      statusLabel: p.statusLabel,
      role: p.role,
      timeframe: p.timeframe,
      previewImage: p.previewImage,
      previewAlt: p.previewAlt,
      previewCaption: p.previewCaption,
      summary: p.summary,
      problemStatement: p.problemStatement,
      approach: p.approach,
      highlights: p.highlights,
      architectureNotes: p.architectureNotes,
      stack: p.stack,
      outcomeNote: p.outcomeNote,
      availabilityNote: p.availabilityNote,
      revision: 1,
      createdAt: new Date("2026-12-01T00:00:00Z").toISOString(),
      updatedAt: new Date("2026-12-01T00:00:00Z").toISOString(),
    }));
  }

  try {
    const sql = createNeonSqlClient();
    await ensureCmsSchema(sql);
    const rows = await sql.query(
      `SELECT id::text AS id, slug, title, tagline, category, featured, status, status_label,
              role, timeframe, preview_image, preview_alt, preview_caption,
              summary, problem_statement, approach, highlights, architecture_notes,
              stack, outcome_note, availability_note, revision, created_at, updated_at
       FROM public.cms_projects
       WHERE status = 'published'
       ORDER BY featured DESC, updated_at DESC`,
    );
    return rows.map((r) => mapProjectRow(r as Record<string, unknown>));
  } catch {
    return PORTFOLIO_PROJECTS.map((p) => ({
      id: `seed-${p.slug}`,
      slug: p.slug,
      title: p.title,
      tagline: p.tagline,
      category: p.category,
      featured: p.featured,
      status: "published",
      statusLabel: p.statusLabel,
      role: p.role,
      timeframe: p.timeframe,
      previewImage: p.previewImage,
      previewAlt: p.previewAlt,
      previewCaption: p.previewCaption,
      summary: p.summary,
      problemStatement: p.problemStatement,
      approach: p.approach,
      highlights: p.highlights,
      architectureNotes: p.architectureNotes,
      stack: p.stack,
      outcomeNote: p.outcomeNote,
      availabilityNote: p.availabilityNote,
      revision: 1,
      createdAt: new Date("2026-12-01T00:00:00Z").toISOString(),
      updatedAt: new Date("2026-12-01T00:00:00Z").toISOString(),
    }));
  }
}

export async function getPublishedPublicProjectBySlug(
  rawSlug: string,
): Promise<CmsProjectRecord | null> {
  const slug = rawSlug.trim().toLowerCase();
  if (!slug) {
    return null;
  }
  const all = await listPublishedPublicProjects();
  return all.find((p) => p.slug === slug) ?? null;
}

export function normalizePublicProjectCategory(
  rawCategory: string,
): "Web Platforms" | "AI & Analytics" | "Systems" {
  if (rawCategory === "AI & Analytics" || rawCategory === "Systems") {
    return rawCategory;
  }
  return "Web Platforms";
}
