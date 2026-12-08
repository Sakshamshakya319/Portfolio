import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";
import { assertSameOriginRequest } from "@/server/auth/request-origin";
import { requireAdminSession } from "@/server/auth/session";
import { apiErrorFromUnknown, apiSuccess } from "@/server/http/api-response";
import { createPresignedUploadUrl } from "@/server/storage/presign";
import {
  createStorageS3Client,
  readStorageConfigFromEnv,
} from "@/server/storage/s3-client";

type PresignUploadBody = Readonly<{
  key?: unknown;
  contentType?: unknown;
}>;

export async function POST(request: Request): Promise<Response> {
  try {
    assertSameOriginRequest(request);
    await requireAdminSession();

    let body: PresignUploadBody;
    try {
      body = (await request.json()) as PresignUploadBody;
    } catch {
      throw new AppError({
        code: ERROR_CODES.VALIDATION_ERROR,
        publicMessage: "Invalid JSON request body.",
        internalMessage: "Failed to parse JSON body in presign-upload.",
      });
    }

    const key = typeof body.key === "string" ? body.key : "";
    const contentType = typeof body.contentType === "string" ? body.contentType : "";

    const config = readStorageConfigFromEnv();
    const client = createStorageS3Client(config);
    const signed = await createPresignedUploadUrl(client, {
      bucket: config.bucket,
      key,
      contentType,
      expiresInSeconds: 300,
    });

    return apiSuccess(signed, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "admin.storage.presign_upload.failed" });
  }
}
