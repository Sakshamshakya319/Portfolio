import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";
import { assertSameOriginRequest } from "@/server/auth/request-origin";
import { requireAdminSession } from "@/server/auth/session";
import { createResumeDraft, deleteResumeVersion } from "@/server/cms/resume";
import { createNeonSqlClient } from "@/server/db/neon";
import { apiErrorFromUnknown, apiSuccess } from "@/server/http/api-response";
import { deleteStorageObject } from "@/server/storage/presign";
import { createStorageS3Client, readStorageConfigFromEnv } from "@/server/storage/s3-client";

export const dynamic = "force-dynamic";

export async function POST(request: Request): Promise<Response> {
  try {
    assertSameOriginRequest(request);
    const admin = await requireAdminSession();
    const body: Record<string, unknown> = await request.json();
    const version = await createResumeDraft(createNeonSqlClient(), {
      mediaKey: typeof body.mediaKey === "string" ? body.mediaKey : "",
      title: typeof body.title === "string" ? body.title : "",
      actor: { id: admin.id, name: admin.name },
    });
    return apiSuccess({ version }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "admin.resume.draft.create.failed" });
  }
}

export async function DELETE(request: Request): Promise<Response> {
  try {
    assertSameOriginRequest(request);
    const admin = await requireAdminSession();
    const body: Record<string, unknown> = await request.json();
    const id = typeof body.id === "string" ? body.id : "";
    if (!/^[0-9a-f-]{36}$/i.test(id)) {
      throw new AppError({
        code: ERROR_CODES.VALIDATION_ERROR,
        publicMessage: "Select a valid résumé version.",
        internalMessage: "Invalid résumé version id for deletion.",
      });
    }
    const key = await deleteResumeVersion(createNeonSqlClient(), id, {
      id: admin.id,
      name: admin.name,
    });
    const config = readStorageConfigFromEnv();
    await deleteStorageObject(createStorageS3Client(config), { bucket: config.bucket, key });
    return apiSuccess({ deleted: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "admin.resume.version.delete.failed" });
  }
}
