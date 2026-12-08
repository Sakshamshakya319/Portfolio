import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";
import { assertSameOriginRequest } from "@/server/auth/request-origin";
import { requireAdminSession } from "@/server/auth/session";
import { apiErrorFromUnknown, apiSuccess } from "@/server/http/api-response";
import { deleteStorageObject } from "@/server/storage/presign";
import {
  createStorageS3Client,
  readStorageConfigFromEnv,
} from "@/server/storage/s3-client";

type DeleteObjectBody = Readonly<{
  key?: unknown;
}>;

export async function DELETE(request: Request): Promise<Response> {
  try {
    assertSameOriginRequest(request);
    await requireAdminSession();

    let body: DeleteObjectBody;
    try {
      body = (await request.json()) as DeleteObjectBody;
    } catch {
      throw new AppError({
        code: ERROR_CODES.VALIDATION_ERROR,
        publicMessage: "Invalid JSON request body.",
        internalMessage: "Failed to parse JSON body in storage delete.",
      });
    }

    const key = typeof body.key === "string" ? body.key : "";
    const config = readStorageConfigFromEnv();
    const client = createStorageS3Client(config);
    await deleteStorageObject(client, {
      bucket: config.bucket,
      key,
    });

    return apiSuccess({ deleted: true, key }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "admin.storage.delete.failed" });
  }
}
