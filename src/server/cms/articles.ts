import "server-only";
import type { NeonQueryFunction } from "@neondatabase/serverless";
import { JOURNAL_ARTICLES } from "@/features/journal/data/articles";
import {
  computeArticleMetrics,
  EMPTY_TIPTAP_DOC,
  legacySectionsToTiptapDoc,
  sanitizeTiptapDocument,
} from "@/lib/cms/document";
import { isValidCmsSlug, slugifyCmsText } from "@/lib/cms/slug";
import type {
  ArticleStatus,
  CmsArticleRecord,
  CmsArticleSummary,
  TiptapDoc,
} from "@/lib/cms/types";
import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";
import { validateSafeHttpUrl } from "@/lib/validation/primitives";
import { createNeonSqlClient } from "@/server/db/neon";
import { recordCmsActivity } from "./activity";
import { ensureCmsSchema } from "./schema";

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function parseIso(val: unknown): string {
  if (val instanceof Date) {
    return val.toISOString();
  }
  return typeof val === "string" && val ? val : new Date().toISOString();
}

function parseNullableIso(val: unknown): string | null {
  if (!val) {
    return null;
  }
  return val instanceof Date ? val.toISOString() : String(val);
}

function parseTags(raw: unknown): string[] {
  if (!Array.isArray(raw)) {
    return [];
  }
  return raw
    .filter((t): t is string => typeof t === "string")
    .map((t) => t.trim())
    .filter((t) => t.length > 0)
    .slice(0, 12);
}

function mapArticleSummary(row: Record<string, unknown>): CmsArticleSummary {
  const statusRaw = String(row.status ?? "draft");
  const status: ArticleStatus =
    statusRaw === "published" || statusRaw === "archived" ? statusRaw : "draft";

  return {
    id: String(row.id),
    slug: String(row.slug ?? ""),
    title: String(row.title ?? "Untitled Article"),
    subtitle: String(row.subtitle ?? ""),
    excerpt: String(row.excerpt ?? ""),
    category: String(row.category ?? "Architecture"),
    tags: parseTags(row.tags),
    status,
    revision: Number(row.revision ?? 1),
    coverMediaKey: typeof row.cover_media_key === "string" ? row.cover_media_key : null,
    coverMediaAlt: String(row.cover_media_alt ?? ""),
    authorName: String(row.author_name ?? "Saksham Shakya"),
    wordCount: Number(row.word_count ?? 0),
    readingMinutes: Number(row.reading_minutes ?? 1),
    publishedAt: parseNullableIso(row.published_at),
    createdAt: parseIso(row.created_at),
    updatedAt: parseIso(row.updated_at),
  };
}

function mapArticleRecord(row: Record<string, unknown>): CmsArticleRecord {
  const summary = mapArticleSummary(row);
  let doc: TiptapDoc = EMPTY_TIPTAP_DOC;
  try {
    doc = sanitizeTiptapDocument(row.content_json);
  } catch {
    doc = EMPTY_TIPTAP_DOC;
  }

  return {
    ...summary,
    contentJson: doc,
    contentSchemaVersion: Number(row.content_schema_version ?? 1),
    seoTitle: String(row.seo_title ?? ""),
    seoDescription: String(row.seo_description ?? ""),
    ogImageKey: typeof row.og_image_key === "string" ? row.og_image_key : null,
    canonicalUrl: String(row.canonical_url ?? ""),
    authorId: String(row.author_id ?? ""),
  };
}

function sanitizeMediaKey(raw: string | null | undefined): string | null {
  if (!raw) {
    return null;
  }
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 512 || trimmed.includes("..") || trimmed.includes("\\")) {
    return null;
  }
  if (trimmed.includes("X-Amz-Signature=")) {
    throw new AppError({
      code: ERROR_CODES.VALIDATION_ERROR,
      publicMessage: "Expiring signed URLs cannot be stored as permanent media references.",
      internalMessage: "Blocked ephemeral signed URL in article media field.",
    });
  }
  return trimmed;
}

function validateOptionalCanonical(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) {
    return "";
  }
  const result = validateSafeHttpUrl(trimmed, {
    field: "Canonical URL",
    allowHttp: false,
    allowLocalhost: false,
    allowPath: true,
  });
  if (!result.ok) {
    throw new AppError({
      code: ERROR_CODES.VALIDATION_ERROR,
      publicMessage: "Canonical URL must be a valid HTTPS URL.",
      internalMessage: "Rejected invalid canonical URL.",
    });
  }
  return trimmed;
}

export type ArticleListQuery = Readonly<{
  search?: string;
  status?: string;
  category?: string;
  sort?: "updated_desc" | "published_desc" | "title_asc";
  limit?: number;
}>;

export async function listAdminArticles(
  sql: NeonQueryFunction<false, false>,
  query?: ArticleListQuery,
): Promise<CmsArticleSummary[]> {
  await ensureCmsSchema(sql);

  const conditions: string[] = [];
  const params: unknown[] = [];

  if (query?.status && ["draft", "published", "archived"].includes(query.status)) {
    params.push(query.status);
    conditions.push(`status = $${params.length}`);
  }
  if (query?.category && query.category !== "all") {
    params.push(query.category);
    conditions.push(`category = $${params.length}`);
  }
  if (query?.search?.trim()) {
    params.push(`%${query.search.trim().toLowerCase()}%`);
    conditions.push(
      `(lower(title) LIKE $${params.length} OR lower(slug) LIKE $${params.length} OR lower(excerpt) LIKE $${params.length})`,
    );
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
  const orderClause =
    query?.sort === "published_desc"
      ? "ORDER BY published_at DESC NULLS LAST, updated_at DESC"
      : query?.sort === "title_asc"
        ? "ORDER BY lower(title) ASC"
        : "ORDER BY updated_at DESC";

  const limit = Math.max(1, Math.min(200, query?.limit ?? 100));
  params.push(limit);

  const rows = await sql.query(
    `SELECT id::text AS id, slug, title, subtitle, excerpt, category, tags, status,
            revision, cover_media_key, cover_media_alt, author_name,
            word_count, reading_minutes, published_at, created_at, updated_at
     FROM public.cms_articles
     ${whereClause}
     ${orderClause}
     LIMIT $${params.length}`,
    params,
  );

  return rows.map((r) => mapArticleSummary(r as Record<string, unknown>));
}

export async function getAdminArticleById(
  sql: NeonQueryFunction<false, false>,
  id: string,
): Promise<CmsArticleRecord | null> {
  if (!UUID_PATTERN.test(id.trim())) {
    return null;
  }
  await ensureCmsSchema(sql);

  const rows = await sql.query(
    `SELECT id::text AS id, slug, title, subtitle, excerpt, category, tags, status,
            content_json, content_schema_version, revision,
            cover_media_key, cover_media_alt, seo_title, seo_description,
            og_image_key, canonical_url, author_id, author_name,
            word_count, reading_minutes, published_at, created_at, updated_at
     FROM public.cms_articles
     WHERE id = $1::uuid
     LIMIT 1`,
    [id.trim()],
  );

  return rows[0] ? mapArticleRecord(rows[0] as Record<string, unknown>) : null;
}

async function resolveUniqueSlug(
  sql: NeonQueryFunction<false, false>,
  desiredSlug: string,
  excludeId?: string,
): Promise<string> {
  const candidate = slugifyCmsText(desiredSlug);
  for (let attempt = 0; attempt < 25; attempt += 1) {
    const check = attempt === 0 ? candidate : `${candidate}-${attempt + 1}`;
    const rows = excludeId
      ? await sql.query(
          "SELECT id::text AS id FROM public.cms_articles WHERE slug = $1 AND id <> $2::uuid LIMIT 1",
          [check, excludeId],
        )
      : await sql.query(
          "SELECT id::text AS id FROM public.cms_articles WHERE slug = $1 LIMIT 1",
          [check],
        );
    if (rows.length === 0) {
      return check;
    }
  }
  return `${candidate}-${Date.now().toString(36)}`;
}

export type CreateArticleInput = Readonly<{
  title?: string;
  slug?: string;
  subtitle?: string;
  excerpt?: string;
  category?: string;
  tags?: readonly string[];
  contentJson?: unknown;
  coverMediaKey?: string | null;
  coverMediaAlt?: string;
  seoTitle?: string;
  seoDescription?: string;
  ogImageKey?: string | null;
  canonicalUrl?: string;
  authorId: string;
  authorName: string;
}>;

export async function createAdminArticle(
  sql: NeonQueryFunction<false, false>,
  input: CreateArticleInput,
): Promise<CmsArticleRecord> {
  await ensureCmsSchema(sql);

  const title = (input.title ?? "").trim() || "Untitled Article";
  const slugBase = input.slug?.trim() ? input.slug.trim().toLowerCase() : title;
  const slug = await resolveUniqueSlug(sql, slugBase);

  let doc: TiptapDoc = EMPTY_TIPTAP_DOC;
  if (input.contentJson !== undefined) {
    try {
      doc = sanitizeTiptapDocument(input.contentJson);
    } catch (err) {
      throw new AppError({
        code: ERROR_CODES.VALIDATION_ERROR,
        publicMessage: err instanceof Error ? err.message : "Invalid article document format.",
        internalMessage: "Rejected invalid Tiptap JSON on createAdminArticle.",
      });
    }
  }

  const subtitle = (input.subtitle ?? "").trim().slice(0, 320);
  const excerpt = (input.excerpt ?? "").trim().slice(0, 500);
  const category = (input.category ?? "Architecture").trim().slice(0, 80) || "Architecture";
  const tags = parseTags(input.tags ?? []);
  const coverMediaKey = sanitizeMediaKey(input.coverMediaKey);
  const coverMediaAlt = (input.coverMediaAlt ?? "").trim().slice(0, 300);
  const ogImageKey = sanitizeMediaKey(input.ogImageKey);
  const seoTitle = (input.seoTitle ?? "").trim().slice(0, 120);
  const seoDescription = (input.seoDescription ?? "").trim().slice(0, 320);
  const canonicalUrl = validateOptionalCanonical(input.canonicalUrl ?? "");

  const metrics = computeArticleMetrics(doc, title, excerpt);
  const id = crypto.randomUUID();

  const rows = await sql.query(
    `INSERT INTO public.cms_articles (
      id, slug, title, subtitle, excerpt, category, tags, status,
      content_json, content_schema_version, revision,
      cover_media_key, cover_media_alt, seo_title, seo_description,
      og_image_key, canonical_url, author_id, author_name,
      word_count, reading_minutes
    ) VALUES (
      $1::uuid, $2, $3, $4, $5, $6, $7::jsonb, 'draft',
      $8::jsonb, 1, 1,
      $9, $10, $11, $12,
      $13, $14, $15, $16,
      $17, $18
    ) RETURNING
      id::text AS id, slug, title, subtitle, excerpt, category, tags, status,
      content_json, content_schema_version, revision,
      cover_media_key, cover_media_alt, seo_title, seo_description,
      og_image_key, canonical_url, author_id, author_name,
      word_count, reading_minutes, published_at, created_at, updated_at`,
    [
      id,
      slug,
      title,
      subtitle,
      excerpt,
      category,
      JSON.stringify(tags),
      JSON.stringify(doc),
      coverMediaKey,
      coverMediaAlt,
      seoTitle,
      seoDescription,
      ogImageKey,
      canonicalUrl,
      input.authorId,
      input.authorName,
      metrics.wordCount,
      metrics.readingMinutes,
    ],
  );

  const created = mapArticleRecord(rows[0] as Record<string, unknown>);
  await recordCmsActivity(sql, {
    actorId: input.authorId,
    actorName: input.authorName,
    action: "created_draft",
    entityType: "article",
    entityId: created.id,
    entityTitle: created.title,
  });

  return created;
}

export type UpdateArticleInput = Readonly<{
  id: string;
  expectedRevision: number;
  title?: string;
  slug?: string;
  subtitle?: string;
  excerpt?: string;
  category?: string;
  tags?: readonly string[];
  contentJson?: unknown;
  coverMediaKey?: string | null;
  coverMediaAlt?: string;
  seoTitle?: string;
  seoDescription?: string;
  ogImageKey?: string | null;
  canonicalUrl?: string;
  actorId: string;
  actorName: string;
  isAutosave?: boolean;
}>;

export async function updateAdminArticle(
  sql: NeonQueryFunction<false, false>,
  input: UpdateArticleInput,
): Promise<CmsArticleRecord> {
  const existing = await getAdminArticleById(sql, input.id);
  if (!existing) {
    throw new AppError({
      code: ERROR_CODES.NOT_FOUND,
      publicMessage: "Article not found.",
      internalMessage: `Attempted to update missing article ${input.id}.`,
    });
  }

  if (existing.revision !== input.expectedRevision) {
    throw new AppError({
      code: ERROR_CODES.CONFLICT,
      publicMessage:
        "This article was modified in another session or newer save. Reload to sync before saving.",
      internalMessage: `Optimistic concurrency mismatch on article ${existing.id}: expected rev ${input.expectedRevision}, actual ${existing.revision}.`,
    });
  }

  const title =
    input.title !== undefined
      ? input.title.trim().slice(0, 200) || "Untitled Article"
      : existing.title;

  let nextSlug = existing.slug;
  if (input.slug !== undefined) {
    const cleanSlug = input.slug.trim().toLowerCase();
    if (!isValidCmsSlug(cleanSlug)) {
      throw new AppError({
        code: ERROR_CODES.VALIDATION_ERROR,
        publicMessage:
          "Slug must use lowercase letters, numbers, and hyphens only (e.g. edge-first-architecture).",
        internalMessage: `Rejected invalid article slug: ${cleanSlug}`,
      });
    }
    const duplicate = await sql.query(
      "SELECT id::text AS id FROM public.cms_articles WHERE slug = $1 AND id <> $2::uuid LIMIT 1",
      [cleanSlug, existing.id],
    );
    if (duplicate.length > 0) {
      throw new AppError({
        code: ERROR_CODES.CONFLICT,
        publicMessage: "Another article already uses that URL slug.",
        internalMessage: `Duplicate slug conflict: ${cleanSlug}`,
      });
    }
    nextSlug = cleanSlug;
  }

  let doc = existing.contentJson;
  if (input.contentJson !== undefined) {
    try {
      doc = sanitizeTiptapDocument(input.contentJson);
    } catch (err) {
      throw new AppError({
        code: ERROR_CODES.VALIDATION_ERROR,
        publicMessage: err instanceof Error ? err.message : "Invalid article document format.",
        internalMessage: "Rejected invalid Tiptap JSON on updateAdminArticle.",
      });
    }
  }

  const subtitle =
    input.subtitle !== undefined ? input.subtitle.trim().slice(0, 320) : existing.subtitle;
  const excerpt =
    input.excerpt !== undefined ? input.excerpt.trim().slice(0, 500) : existing.excerpt;
  const category =
    input.category !== undefined
      ? input.category.trim().slice(0, 80) || existing.category
      : existing.category;
  const tags = input.tags !== undefined ? parseTags(input.tags) : existing.tags;
  const coverMediaKey =
    input.coverMediaKey !== undefined
      ? sanitizeMediaKey(input.coverMediaKey)
      : existing.coverMediaKey;
  const coverMediaAlt =
    input.coverMediaAlt !== undefined
      ? input.coverMediaAlt.trim().slice(0, 300)
      : existing.coverMediaAlt;
  const seoTitle =
    input.seoTitle !== undefined ? input.seoTitle.trim().slice(0, 120) : existing.seoTitle;
  const seoDescription =
    input.seoDescription !== undefined
      ? input.seoDescription.trim().slice(0, 320)
      : existing.seoDescription;
  const ogImageKey =
    input.ogImageKey !== undefined ? sanitizeMediaKey(input.ogImageKey) : existing.ogImageKey;
  const canonicalUrl =
    input.canonicalUrl !== undefined
      ? validateOptionalCanonical(input.canonicalUrl)
      : existing.canonicalUrl;

  const metrics = computeArticleMetrics(doc, title, excerpt);

  const rows = await sql.query(
    `UPDATE public.cms_articles
     SET slug = $2,
         title = $3,
         subtitle = $4,
         excerpt = $5,
         category = $6,
         tags = $7::jsonb,
         content_json = $8::jsonb,
         cover_media_key = $9,
         cover_media_alt = $10,
         seo_title = $11,
         seo_description = $12,
         og_image_key = $13,
         canonical_url = $14,
         word_count = $15,
         reading_minutes = $16,
         revision = revision + 1,
         updated_at = NOW()
     WHERE id = $1::uuid AND revision = $17
     RETURNING
       id::text AS id, slug, title, subtitle, excerpt, category, tags, status,
       content_json, content_schema_version, revision,
       cover_media_key, cover_media_alt, seo_title, seo_description,
       og_image_key, canonical_url, author_id, author_name,
       word_count, reading_minutes, published_at, created_at, updated_at`,
    [
      existing.id,
      nextSlug,
      title,
      subtitle,
      excerpt,
      category,
      JSON.stringify(tags),
      JSON.stringify(doc),
      coverMediaKey,
      coverMediaAlt,
      seoTitle,
      seoDescription,
      ogImageKey,
      canonicalUrl,
      metrics.wordCount,
      metrics.readingMinutes,
      input.expectedRevision,
    ],
  );

  if (rows.length === 0) {
    throw new AppError({
      code: ERROR_CODES.CONFLICT,
      publicMessage:
        "A newer edit occurred concurrently. Refresh the editor to load the latest revision.",
      internalMessage: `Atomic revision lock failed on updateAdminArticle (${existing.id}).`,
    });
  }

  const updated = mapArticleRecord(rows[0] as Record<string, unknown>);
  if (!input.isAutosave) {
    await recordCmsActivity(sql, {
      actorId: input.actorId,
      actorName: input.actorName,
      action: "updated_article",
      entityType: "article",
      entityId: updated.id,
      entityTitle: updated.title,
    });
  }

  return updated;
}

export async function setAdminArticleStatus(
  sql: NeonQueryFunction<false, false>,
  input: Readonly<{
    id: string;
    status: ArticleStatus;
    actorId: string;
    actorName: string;
  }>,
): Promise<CmsArticleRecord> {
  const existing = await getAdminArticleById(sql, input.id);
  if (!existing) {
    throw new AppError({
      code: ERROR_CODES.NOT_FOUND,
      publicMessage: "Article not found.",
      internalMessage: `Article ${input.id} missing during status transition.`,
    });
  }

  if (input.status === "published") {
    const cleanTitle = existing.title.trim();
    if (!cleanTitle || cleanTitle === "Untitled Article") {
      throw new AppError({
        code: ERROR_CODES.VALIDATION_ERROR,
        publicMessage: "Please set a clear article title before publishing.",
        internalMessage: "Publish blocked: untitled or empty title.",
      });
    }
    if (!isValidCmsSlug(existing.slug)) {
      throw new AppError({
        code: ERROR_CODES.VALIDATION_ERROR,
        publicMessage: "Please configure a valid URL slug before publishing.",
        internalMessage: "Publish blocked: invalid slug.",
      });
    }
    const metrics = computeArticleMetrics(existing.contentJson);
    if (metrics.plainText.length < 20) {
      throw new AppError({
        code: ERROR_CODES.VALIDATION_ERROR,
        publicMessage: "Please write article body content before publishing.",
        internalMessage: "Publish blocked: insufficient body content.",
      });
    }
  }

  const rows = await sql.query(
    `UPDATE public.cms_articles
     SET status = $2,
         published_at = CASE
           WHEN $2 = 'published' AND published_at IS NULL THEN NOW()
           ELSE published_at
         END,
         revision = revision + 1,
         updated_at = NOW()
     WHERE id = $1::uuid
     RETURNING
       id::text AS id, slug, title, subtitle, excerpt, category, tags, status,
       content_json, content_schema_version, revision,
       cover_media_key, cover_media_alt, seo_title, seo_description,
       og_image_key, canonical_url, author_id, author_name,
       word_count, reading_minutes, published_at, created_at, updated_at`,
    [existing.id, input.status],
  );

  const updated = mapArticleRecord(rows[0] as Record<string, unknown>);
  await recordCmsActivity(sql, {
    actorId: input.actorId,
    actorName: input.actorName,
    action: `${input.status}_article`,
    entityType: "article",
    entityId: updated.id,
    entityTitle: updated.title,
  });

  return updated;
}

export async function duplicateAdminArticle(
  sql: NeonQueryFunction<false, false>,
  input: Readonly<{
    id: string;
    actorId: string;
    actorName: string;
  }>,
): Promise<CmsArticleRecord> {
  const existing = await getAdminArticleById(sql, input.id);
  if (!existing) {
    throw new AppError({
      code: ERROR_CODES.NOT_FOUND,
      publicMessage: "Article not found.",
      internalMessage: `Duplicate failed: missing article ${input.id}.`,
    });
  }

  const copyTitle = `${existing.title} (Copy)`.slice(0, 190);
  const duplicated = await createAdminArticle(sql, {
    title: copyTitle,
    slug: `${existing.slug}-copy`,
    subtitle: existing.subtitle,
    excerpt: existing.excerpt,
    category: existing.category,
    tags: existing.tags,
    contentJson: existing.contentJson,
    coverMediaKey: existing.coverMediaKey,
    coverMediaAlt: existing.coverMediaAlt,
    seoTitle: existing.seoTitle,
    seoDescription: existing.seoDescription,
    ogImageKey: existing.ogImageKey,
    canonicalUrl: existing.canonicalUrl,
    authorId: input.actorId,
    authorName: input.actorName,
  });

  return duplicated;
}

export async function deleteAdminArticle(
  sql: NeonQueryFunction<false, false>,
  input: Readonly<{
    id: string;
    actorId: string;
    actorName: string;
  }>,
): Promise<void> {
  const existing = await getAdminArticleById(sql, input.id);
  if (!existing) {
    throw new AppError({
      code: ERROR_CODES.NOT_FOUND,
      publicMessage: "Article not found.",
      internalMessage: `Delete failed: missing article ${input.id}.`,
    });
  }

  await sql.query("DELETE FROM public.cms_articles WHERE id = $1::uuid", [existing.id]);
  await recordCmsActivity(sql, {
    actorId: input.actorId,
    actorName: input.actorName,
    action: "deleted_article",
    entityType: "article",
    entityId: existing.id,
    entityTitle: existing.title,
  });
}

function buildFallbackPublishedRecords(): CmsArticleRecord[] {
  return JOURNAL_ARTICLES.map((legacy) => {
    const doc = legacySectionsToTiptapDoc(legacy.sections);
    const metrics = computeArticleMetrics(doc, legacy.title, legacy.summary);
    return {
      id: `seed-${legacy.slug}`,
      slug: legacy.slug,
      title: legacy.title,
      subtitle: legacy.subtitle,
      excerpt: legacy.summary,
      category: legacy.topic,
      tags: [legacy.topic, legacy.publishedLabel],
      status: "published",
      contentJson: doc,
      contentSchemaVersion: 1,
      revision: 1,
      coverMediaKey: null,
      coverMediaAlt: "",
      seoTitle: legacy.title,
      seoDescription: legacy.summary,
      ogImageKey: null,
      canonicalUrl: "",
      authorId: "seed",
      authorName: "Saksham Shakya",
      wordCount: metrics.wordCount,
      readingMinutes: metrics.readingMinutes,
      publishedAt: new Date("2026-12-01T00:00:00Z").toISOString(),
      createdAt: new Date("2026-12-01T00:00:00Z").toISOString(),
      updatedAt: new Date("2026-12-01T00:00:00Z").toISOString(),
    };
  });
}

/**
 * Retrieves published articles for public Digital Journal pages, falling back safely to
 * static seeds only when Postgres is unconfigured/unreachable during offline builds/sandboxes.
 */
export async function listPublishedPublicArticles(): Promise<CmsArticleSummary[]> {
  if (!process.env.neon_db?.trim()) {
    return buildFallbackPublishedRecords();
  }

  try {
    const sql = createNeonSqlClient();
    await ensureCmsSchema(sql);
    const rows = await sql.query(
      `SELECT id::text AS id, slug, title, subtitle, excerpt, category, tags, status,
              revision, cover_media_key, cover_media_alt, author_name,
              word_count, reading_minutes, published_at, created_at, updated_at
       FROM public.cms_articles
       WHERE status = 'published'
       ORDER BY published_at DESC NULLS LAST, updated_at DESC`,
    );
    return rows.map((r) => mapArticleSummary(r as Record<string, unknown>));
  } catch {
    return buildFallbackPublishedRecords();
  }
}

export async function getPublishedPublicArticleBySlug(
  rawSlug: string,
): Promise<CmsArticleRecord | null> {
  const cleanSlug = rawSlug.trim().toLowerCase();
  if (!cleanSlug) {
    return null;
  }

  if (!process.env.neon_db?.trim()) {
    return buildFallbackPublishedRecords().find((a) => a.slug === cleanSlug) ?? null;
  }

  try {
    const sql = createNeonSqlClient();
    await ensureCmsSchema(sql);
    const rows = await sql.query(
      `SELECT id::text AS id, slug, title, subtitle, excerpt, category, tags, status,
              content_json, content_schema_version, revision,
              cover_media_key, cover_media_alt, seo_title, seo_description,
              og_image_key, canonical_url, author_id, author_name,
              word_count, reading_minutes, published_at, created_at, updated_at
       FROM public.cms_articles
       WHERE slug = $1 AND status = 'published'
       LIMIT 1`,
      [cleanSlug],
    );
    return rows[0] ? mapArticleRecord(rows[0] as Record<string, unknown>) : null;
  } catch {
    return buildFallbackPublishedRecords().find((a) => a.slug === cleanSlug) ?? null;
  }
}
