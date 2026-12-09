import "server-only";
import {
  DeleteObjectCommand,
  GetObjectCommand,
  HeadBucketCommand,
  PutObjectCommand,
  type S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";
import { validateStorageObjectKey } from "./s3-client";

const ALLOWED_UPLOAD_CONTENT_TYPES = new Set<string>([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "application/pdf",
]);

function clampExpirySeconds(expiresInSeconds: number | undefined, fallback = 300): number {
  const candidate = expiresInSeconds ?? fallback;
  if (!Number.isFinite(candidate)) {
    return fallback;
  }
  return Math.max(60, Math.min(900, Math.round(candidate)));
}

/**
 * Generates a short-lived presigned PUT URL for an allowlisted media content type.
 */
export async function createPresignedUploadUrl(
  client: S3Client,
  input: Readonly<{
    bucket: string;
    key: string;
    contentType: string;
    expiresInSeconds?: number;
  }>,
): Promise<{ url: string; key: string; expiresInSeconds: number }> {
  const key = validateStorageObjectKey(input.key);
  const contentType = input.contentType.trim().toLowerCase();

  if (!ALLOWED_UPLOAD_CONTENT_TYPES.has(contentType)) {
    throw new AppError({
      code: ERROR_CODES.VALIDATION_ERROR,
      publicMessage: "Unsupported media content type.",
      internalMessage: `Rejected presigned upload content type: ${contentType}`,
    });
  }

  const expiresInSeconds = clampExpirySeconds(input.expiresInSeconds, 300);
  const command = new PutObjectCommand({
    Bucket: input.bucket,
    Key: key,
    ContentType: contentType,
  });
  const url = await getSignedUrl(client, command, { expiresIn: expiresInSeconds });

  return { url, key, expiresInSeconds };
}

/**
 * Generates a short-lived presigned GET URL for reading an object from Neon S3 storage.
 */
export async function createPresignedDownloadUrl(
  client: S3Client,
  input: Readonly<{
    bucket: string;
    key: string;
    expiresInSeconds?: number;
    disposition?: "attachment" | "inline";
    filename?: string;
  }>,
): Promise<{ url: string; key: string; expiresInSeconds: number }> {
  const key = validateStorageObjectKey(input.key);
  const expiresInSeconds = clampExpirySeconds(input.expiresInSeconds, 300);
  const command = new GetObjectCommand({
    Bucket: input.bucket,
    Key: key,
    ResponseContentType: "application/pdf",
    ...(input.disposition && input.filename
      ? {
          ResponseContentDisposition: `${input.disposition}; filename="${input.filename.replace(/["\\\r\n]/g, "-")}"`,
        }
      : {}),
  });
  const url = await getSignedUrl(client, command, { expiresIn: expiresInSeconds });

  return { url, key, expiresInSeconds };
}

/**
 * Deletes an object key from Neon Object Storage.
 */
export async function deleteStorageObject(
  client: S3Client,
  input: Readonly<{ bucket: string; key: string }>,
): Promise<void> {
  const key = validateStorageObjectKey(input.key);
  await client.send(
    new DeleteObjectCommand({
      Bucket: input.bucket,
      Key: key,
    }),
  );
}

/**
 * Verifies connectivity and existence of the configured S3 bucket.
 */
export async function checkStorageBucketExists(
  client: S3Client,
  bucket: string,
): Promise<boolean> {
  try {
    await client.send(new HeadBucketCommand({ Bucket: bucket }));
    return true;
  } catch {
    return false;
  }
}
