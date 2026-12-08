import "server-only";
import { S3Client } from "@aws-sdk/client-s3";
import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";
import { validateSafeHttpUrl } from "@/lib/validation/primitives";

export type StorageConfigInput = Readonly<{
  endpoint?: string;
  region?: string;
  accessKeyId?: string;
  secretAccessKey?: string;
  bucket?: string;
}>;

export type StorageConfig = Readonly<{
  endpoint: string;
  region: string;
  accessKeyId: string;
  secretAccessKey: string;
  bucket: string;
}>;

const CONTROL_CHAR_PATTERN = /[\u0000-\u001f\u007f]/;

/**
 * Validates and normalizes S3-compatible object storage configuration (e.g. Neon Object Storage).
 */
export function parseStorageConfig(input: StorageConfigInput): StorageConfig {
  const endpointRaw = requireNonEmpty(input.endpoint, "AWS_ENDPOINT_URL_S3");
  const endpointValidation = validateSafeHttpUrl(endpointRaw, {
    field: "AWS_ENDPOINT_URL_S3",
    allowHttp: false,
    allowLocalhost: true,
    allowPath: true,
  });

  if (!endpointValidation.ok) {
    const message = "Invalid server configuration: AWS_ENDPOINT_URL_S3 must be an HTTPS URL.";
    throw new AppError({
      code: ERROR_CODES.INVALID_CONFIGURATION,
      publicMessage: message,
      internalMessage: message,
    });
  }

  return Object.freeze({
    endpoint: endpointValidation.data.toString(),
    region: requireNonEmpty(input.region, "AWS_REGION"),
    accessKeyId: requireNonEmpty(input.accessKeyId, "AWS_ACCESS_KEY_ID"),
    secretAccessKey: requireNonEmpty(input.secretAccessKey, "AWS_SECRET_ACCESS_KEY"),
    bucket: input.bucket?.trim() || "living-portfolio-media",
  });
}

/**
 * Resolves S3 storage configuration from runtime environment variables.
 */
export function readStorageConfigFromEnv(
  env: Record<string, string | undefined> = process.env,
): StorageConfig {
  return parseStorageConfig({
    endpoint: env.AWS_ENDPOINT_URL_S3,
    region: env.AWS_REGION,
    accessKeyId: env.AWS_ACCESS_KEY_ID,
    secretAccessKey: env.AWS_SECRET_ACCESS_KEY,
    bucket: env.AWS_S3_BUCKET,
  });
}

/**
 * Instantiates an AWS SDK v3 S3 client configured with path-style addressing for Neon Object Storage.
 */
export function createStorageS3Client(config: StorageConfig): S3Client {
  return new S3Client({
    region: config.region,
    endpoint: config.endpoint,
    credentials: {
      accessKeyId: config.accessKeyId,
      secretAccessKey: config.secretAccessKey,
    },
    forcePathStyle: true,
  });
}

/**
 * Validates object keys to prevent path traversal, leading slashes, or control characters.
 */
export function validateStorageObjectKey(rawKey: string): string {
  const key = rawKey.trim();
  if (
    key.length === 0 ||
    key.length > 512 ||
    key.startsWith("/") ||
    key.includes("\\") ||
    CONTROL_CHAR_PATTERN.test(key)
  ) {
    throw new AppError({
      code: ERROR_CODES.VALIDATION_ERROR,
      publicMessage: "Invalid storage object key.",
      internalMessage: "Rejected storage object key failing format validation.",
    });
  }

  const segments = key.split("/");
  if (segments.some((segment) => segment === "" || segment === "." || segment === "..")) {
    throw new AppError({
      code: ERROR_CODES.VALIDATION_ERROR,
      publicMessage: "Invalid storage object key path.",
      internalMessage: "Rejected storage object key containing empty or traversal path segments.",
    });
  }

  return key;
}

function requireNonEmpty(value: string | undefined, variableName: string): string {
  const normalized = value?.trim();
  if (!normalized) {
    const message = `Missing required server configuration: ${variableName}.`;
    throw new AppError({
      code: ERROR_CODES.INVALID_CONFIGURATION,
      publicMessage: message,
      internalMessage: message,
    });
  }
  return normalized;
}
