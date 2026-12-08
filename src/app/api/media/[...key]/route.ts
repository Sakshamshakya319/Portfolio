import { GetObjectCommand } from "@aws-sdk/client-s3";
import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";
import { getVerifiedAdminSession } from "@/server/auth/session";
import { getPublicMediaMetadata } from "@/server/cms/media";
import { apiErrorFromUnknown } from "@/server/http/api-response";
import {
  createStorageS3Client,
  readStorageConfigFromEnv,
  validateStorageObjectKey,
} from "@/server/storage/s3-client";

const SAFE_DELIVERY_MIMES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "application/pdf",
]);

type MediaRouteProps = Readonly<{
  params: Promise<{ key: string[] }>;
}>;

export async function GET(
  _request: Request,
  { params }: MediaRouteProps,
): Promise<Response> {
  try {
    const resolved = await params;
    const rawKey = (resolved.key ?? []).map((seg) => decodeURIComponent(seg)).join("/");
    const key = validateStorageObjectKey(rawKey);

    const metadata = await getPublicMediaMetadata(key);
    if (!metadata) {
      const admin = await getVerifiedAdminSession();
      if (!admin) {
        throw new AppError({
          code: ERROR_CODES.NOT_FOUND,
          publicMessage: "Media asset not found.",
          internalMessage: `Blocked uncatalogued public media request: ${key}`,
        });
      }
    }

    const mime = metadata?.contentType ?? "application/octet-stream";
    if (metadata && !SAFE_DELIVERY_MIMES.has(mime)) {
      throw new AppError({
        code: ERROR_CODES.FORBIDDEN,
        publicMessage: "Unsupported media delivery format.",
        internalMessage: `Blocked unsafe media MIME delivery: ${mime}`,
      });
    }

    const config = readStorageConfigFromEnv();
    const s3 = createStorageS3Client(config);
    const obj = await s3
      .send(new GetObjectCommand({ Bucket: config.bucket, Key: key }))
      .catch(() => null);

    if (!obj || !obj.Body) {
      throw new AppError({
        code: ERROR_CODES.NOT_FOUND,
        publicMessage: "Media asset not found.",
        internalMessage: `Missing S3 object on public delivery: ${key}`,
      });
    }

    const bytes = await obj.Body.transformToByteArray();
    const resolvedMime =
      metadata?.contentType && SAFE_DELIVERY_MIMES.has(metadata.contentType)
        ? metadata.contentType
        : obj.ContentType && SAFE_DELIVERY_MIMES.has(obj.ContentType)
          ? obj.ContentType
          : "application/octet-stream";

    return new Response(Buffer.from(bytes), {
      status: 200,
      headers: {
        "Content-Type": resolvedMime,
        "Content-Length": String(bytes.byteLength),
        "X-Content-Type-Options": "nosniff",
        "Content-Disposition":
          resolvedMime === "application/pdf" ? "inline" : "inline",
        "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "public.media.delivery.failed" });
  }
}
