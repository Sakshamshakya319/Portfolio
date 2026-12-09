import "server-only";
import {
  GetObjectCommand,
  HeadObjectCommand,
  ListObjectsV2Command,
} from "@aws-sdk/client-s3";
import type { NeonQueryFunction } from "@neondatabase/serverless";
import { buildPublicMediaUrl } from "@/lib/cms/slug";
import type { CmsMediaRecord, MediaKind } from "@/lib/cms/types";
import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";
import { deleteStorageObject } from "@/server/storage/presign";
import { createNeonSqlClient } from "@/server/db/neon";
import {
  createStorageS3Client,
  readStorageConfigFromEnv,
  validateStorageObjectKey,
} from "@/server/storage/s3-client";
import { recordCmsActivity } from "./activity";
import { ensureCmsSchema } from "./schema";

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

const ALLOWED_IMAGE_MIMES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);
const ALLOWED_DOCUMENT_MIMES = new Set(["application/pdf"]);

/**
 * Inspects file magic bytes so spoofed Content-Type headers (e.g. HTML/SVG uploaded as PNG) are rejected.
 */
export function verifyMagicBytesMatchContentType(
  bytes: Uint8Array,
  contentType: string,
): boolean {
  if (bytes.length < 4) {
    return false;
  }

  switch (contentType) {
    case "image/jpeg":
      return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
    case "image/png":
      return (
        bytes[0] === 0x89 &&
        bytes[1] === 0x50 &&
        bytes[2] === 0x4e &&
        bytes[3] === 0x47
      );
    case "image/webp":
      return (
        bytes.length >= 12 &&
        bytes[0] === 0x52 &&
        bytes[1] === 0x49 &&
        bytes[2] === 0x46 &&
        bytes[3] === 0x46 &&
        bytes[8] === 0x57 &&
        bytes[9] === 0x45 &&
        bytes[10] === 0x42 &&
        bytes[11] === 0x50
      );
    case "image/avif":
      return (
        bytes.length >= 12 &&
        bytes[4] === 0x66 &&
        bytes[5] === 0x74 &&
        bytes[6] === 0x79 &&
        bytes[7] === 0x70
      );
    case "application/pdf":
      return (
        bytes[0] === 0x25 &&
        bytes[1] === 0x50 &&
        bytes[2] === 0x44 &&
        bytes[3] === 0x46 &&
        bytes[4] === 0x2d
      );
    default:
      return false;
  }
}

function inferContentTypeFromKey(key: string): string {
  const lower = key.toLowerCase();
  if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
  if (lower.endsWith(".png")) return "image/png";
  if (lower.endsWith(".webp")) return "image/webp";
  if (lower.endsWith(".avif")) return "image/avif";
  if (lower.endsWith(".pdf")) return "application/pdf";
  return "application/octet-stream";
}

function inferKind(contentType: string): MediaKind {
  return ALLOWED_DOCUMENT_MIMES.has(contentType) ? "document" : "image";
}

function mapMediaRow(row: Record<string, unknown>): CmsMediaRecord {
  const contentType = String(row.content_type ?? "image/jpeg");
  const kindRaw = String(row.kind ?? inferKind(contentType));
  return {
    key: String(row.key),
    filename: String(row.filename ?? String(row.key).split("/").pop() ?? "asset"),
    contentType,
    kind: kindRaw === "document" ? "document" : "image",
    sizeBytes: Number(row.size_bytes ?? 0),
    altText: String(row.alt_text ?? ""),
    caption: String(row.caption ?? ""),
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

/**
 * Lists live S3 bucket objects synchronized with Postgres CMS media metadata.
 */
export async function listAdminMediaLibrary(
  sql: NeonQueryFunction<false, false>,
  options?: Readonly<{
    search?: string;
    kind?: "all" | MediaKind;
  }>,
): Promise<{
  bucket: string;
  region: string;
  items: CmsMediaRecord[];
}> {
  await ensureCmsSchema(sql);
  const config = readStorageConfigFromEnv();
  const s3Client = createStorageS3Client(config);

  const listed = await s3Client.send(
    new ListObjectsV2Command({
      Bucket: config.bucket,
      MaxKeys: 200,
    }),
  );

  const s3Objects = (listed.Contents ?? []).filter(
    (entry): entry is { Key: string; Size?: number; LastModified?: Date } =>
      typeof entry.Key === "string",
  );

  // Sync any pre-existing S3 keys cleanly into cms_media metadata table
  for (const obj of s3Objects) {
    const inferredMime = inferContentTypeFromKey(obj.Key);
    const kind = inferKind(inferredMime);
    const filename = obj.Key.split("/").pop() || obj.Key;
    await sql.query(
      `INSERT INTO public.cms_media (key, filename, content_type, kind, size_bytes, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $6)
       ON CONFLICT (key) DO UPDATE SET size_bytes = EXCLUDED.size_bytes`,
      [
        obj.Key,
        filename,
        inferredMime,
        kind,
        obj.Size ?? 0,
        obj.LastModified ?? new Date(),
      ],
    );
  }

  const rows = await sql.query(
    `SELECT key, filename, content_type, kind, size_bytes, alt_text, caption, created_at, updated_at
     FROM public.cms_media
     ORDER BY created_at DESC`,
  );

  const s3Keys = new Set(s3Objects.map((o) => o.Key));
  let items = rows
    .map((r) => mapMediaRow(r as Record<string, unknown>))
    .filter((item) => s3Keys.has(item.key));

  if (options?.kind && options.kind !== "all") {
    items = items.filter((item) => item.kind === options.kind);
  }
  if (options?.search?.trim()) {
    const q = options.search.trim().toLowerCase();
    items = items.filter(
      (item) =>
        item.filename.toLowerCase().includes(q) ||
        item.key.toLowerCase().includes(q) ||
        item.altText.toLowerCase().includes(q) ||
        item.caption.toLowerCase().includes(q),
    );
  }

  return {
    bucket: config.bucket,
    region: config.region,
    items,
  };
}

/**
 * Verifies an uploaded S3 object via HeadObject + magic-byte signature inspection,
 * cleans up spoofed/oversized objects automatically, and commits metadata to Postgres.
 */
export async function commitUploadedMedia(
  sql: NeonQueryFunction<false, false>,
  input: Readonly<{
    key: string;
    filename: string;
    contentType: string;
    altText?: string;
    caption?: string;
    actorId: string;
    actorName: string;
  }>,
): Promise<CmsMediaRecord> {
  await ensureCmsSchema(sql);
  const key = validateStorageObjectKey(input.key);
  const contentType = input.contentType.trim().toLowerCase();

  if (!ALLOWED_IMAGE_MIMES.has(contentType) && !ALLOWED_DOCUMENT_MIMES.has(contentType)) {
    throw new AppError({
      code: ERROR_CODES.VALIDATION_ERROR,
      publicMessage: "Unsupported media type. Upload JPG, PNG, WebP, AVIF, or PDF files only.",
      internalMessage: `Rejected commitUploadedMedia MIME: ${contentType}`,
    });
  }

  const config = readStorageConfigFromEnv();
  const s3Client = createStorageS3Client(config);

  const head = await s3Client
    .send(new HeadObjectCommand({ Bucket: config.bucket, Key: key }))
    .catch(() => null);

  if (!head) {
    throw new AppError({
      code: ERROR_CODES.NOT_FOUND,
      publicMessage: "Uploaded file was not found in storage.",
      internalMessage: `Missing object during media commit: ${key}`,
    });
  }

  const sizeBytes = Number(head.ContentLength ?? 0);
  if (sizeBytes <= 0 || sizeBytes > MAX_UPLOAD_BYTES || head.ContentType?.toLowerCase() !== contentType) {
    await deleteStorageObject(s3Client, { bucket: config.bucket, key }).catch(() => {});
    throw new AppError({
      code: ERROR_CODES.VALIDATION_ERROR,
      publicMessage: "Media file metadata is invalid or the file exceeds 10 MB.",
      internalMessage: `Deleted invalid media upload (${sizeBytes} bytes, ${head.ContentType ?? "missing content type"}): ${key}`,
    });
  }

  const sliceRes = await s3Client.send(
    new GetObjectCommand({
      Bucket: config.bucket,
      Key: key,
      Range: "bytes=0-15",
    }),
  );
  const headerBytes = sliceRes.Body ? await sliceRes.Body.transformToByteArray() : new Uint8Array();
  if (!verifyMagicBytesMatchContentType(headerBytes, contentType)) {
    await deleteStorageObject(s3Client, { bucket: config.bucket, key }).catch(() => {});
    throw new AppError({
      code: ERROR_CODES.VALIDATION_ERROR,
      publicMessage: "File content signature does not match its declared media type.",
      internalMessage: `Rejected spoofed upload magic bytes for ${key} (${contentType}).`,
    });
  }

  const cleanFilename =
    input.filename.trim().replace(/[/\\]/g, "").slice(0, 180) ||
    key.split("/").pop() ||
    "asset";
  const kind = inferKind(contentType);

  const rows = await sql.query(
    `INSERT INTO public.cms_media (
      key, filename, content_type, kind, size_bytes, alt_text, caption, uploaded_by
    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    ON CONFLICT (key) DO UPDATE SET
      filename = EXCLUDED.filename,
      content_type = EXCLUDED.content_type,
      kind = EXCLUDED.kind,
      size_bytes = EXCLUDED.size_bytes,
      alt_text = CASE WHEN EXCLUDED.alt_text <> '' THEN EXCLUDED.alt_text ELSE public.cms_media.alt_text END,
      caption = CASE WHEN EXCLUDED.caption <> '' THEN EXCLUDED.caption ELSE public.cms_media.caption END,
      updated_at = NOW()
    RETURNING key, filename, content_type, kind, size_bytes, alt_text, caption, created_at, updated_at`,
    [
      key,
      cleanFilename,
      contentType,
      kind,
      sizeBytes,
      (input.altText ?? "").trim().slice(0, 300),
      (input.caption ?? "").trim().slice(0, 400),
      input.actorId,
    ],
  );

  const saved = mapMediaRow(rows[0] as Record<string, unknown>);
  await recordCmsActivity(sql, {
    actorId: input.actorId,
    actorName: input.actorName,
    action: "uploaded_media",
    entityType: "media",
    entityId: saved.key,
    entityTitle: saved.filename,
  });

  return saved;
}

export async function updateAdminMediaMetadata(
  sql: NeonQueryFunction<false, false>,
  input: Readonly<{
    key: string;
    altText: string;
    caption: string;
    actorId: string;
    actorName: string;
  }>,
): Promise<CmsMediaRecord> {
  await ensureCmsSchema(sql);
  const key = validateStorageObjectKey(input.key);

  const rows = await sql.query(
    `UPDATE public.cms_media
     SET alt_text = $2,
         caption = $3,
         updated_at = NOW()
     WHERE key = $1
     RETURNING key, filename, content_type, kind, size_bytes, alt_text, caption, created_at, updated_at`,
    [key, input.altText.trim().slice(0, 300), input.caption.trim().slice(0, 400)],
  );

  if (rows.length === 0) {
    throw new AppError({
      code: ERROR_CODES.NOT_FOUND,
      publicMessage: "Media asset metadata not found.",
      internalMessage: `Missing cms_media row for ${key}.`,
    });
  }

  const updated = mapMediaRow(rows[0] as Record<string, unknown>);
  await recordCmsActivity(sql, {
    actorId: input.actorId,
    actorName: input.actorName,
    action: "updated_media_metadata",
    entityType: "media",
    entityId: updated.key,
    entityTitle: updated.filename,
  });

  return updated;
}

export async function findMediaAssetReferences(
  sql: NeonQueryFunction<false, false>,
  key: string,
): Promise<{ articles: { id: string; title: string; status: string }[]; resumeVersions: boolean }> {
  await ensureCmsSchema(sql);
  const publicPath = buildPublicMediaUrl(key);

  const rows = await sql.query(
    `SELECT id::text AS id, title, status
     FROM public.cms_articles
     WHERE cover_media_key = $1
        OR og_image_key = $1
        OR content_json::text LIKE $2`,
    [key, `%${publicPath}%`],
  );
  const resumeRows = await sql.query(
    "SELECT 1 FROM public.cms_resume_versions WHERE media_key = $1 LIMIT 1",
    [key],
  );

  return {
    resumeVersions: resumeRows.length > 0,
    articles: rows.map((r) => {
      const row = r as Record<string, unknown>;
      return {
        id: String(row.id),
        title: String(row.title ?? "Untitled"),
        status: String(row.status ?? "draft"),
      };
    }),
  };
}

export async function deleteAdminMediaAsset(
  sql: NeonQueryFunction<false, false>,
  input: Readonly<{
    key: string;
    force?: boolean;
    actorId: string;
    actorName: string;
  }>,
): Promise<void> {
  await ensureCmsSchema(sql);
  const key = validateStorageObjectKey(input.key);

  const refs = await findMediaAssetReferences(sql, key);
  if (refs.resumeVersions) {
    throw new AppError({
      code: ERROR_CODES.CONFLICT,
      publicMessage: "This file belongs to a résumé version. Remove that version from Résumé management first.",
      internalMessage: `Prevented media-library deletion of résumé object ${key}.`,
    });
  }
  if (refs.articles.length > 0 && !input.force) {
    const names = refs.articles.map((a) => `"${a.title}" (${a.status})`).join(", ");
    throw new AppError({
      code: ERROR_CODES.CONFLICT,
      publicMessage: `This asset is referenced in: ${names}. Confirm force deletion if you want to remove it.`,
      internalMessage: `Prevented accidental delete of referenced media ${key}.`,
    });
  }

  const config = readStorageConfigFromEnv();
  const s3Client = createStorageS3Client(config);
  await deleteStorageObject(s3Client, { bucket: config.bucket, key });

  await sql.query("DELETE FROM public.cms_media WHERE key = $1", [key]);
  await recordCmsActivity(sql, {
    actorId: input.actorId,
    actorName: input.actorName,
    action: "deleted_media",
    entityType: "media",
    entityId: key,
    entityTitle: key.split("/").pop() || key,
  });
}

/**
 * Fetches verified CMS media record for public /api/media/[...key] delivery without exposing credentials.
 */
export async function getPublicMediaMetadata(
  key: string,
): Promise<CmsMediaRecord | null> {
  const cleanKey = validateStorageObjectKey(key);
  // Résumé PDFs are served only by the stable published/download and authenticated preview routes.
  // This prevents draft and archived versions from being exposed through the generic media proxy.
  if (cleanKey.startsWith("resume/")) {
    return null;
  }
  if (!process.env.neon_db?.trim()) {
    return null;
  }
  const sql = createNeonSqlClient();
  await ensureCmsSchema(sql);
  const rows = await sql.query(
    `SELECT key, filename, content_type, kind, size_bytes, alt_text, caption, created_at, updated_at
     FROM public.cms_media
     WHERE key = $1
     LIMIT 1`,
    [cleanKey],
  );
  return rows[0] ? mapMediaRow(rows[0] as Record<string, unknown>) : null;
}
