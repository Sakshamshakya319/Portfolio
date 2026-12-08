import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";
import { assertSameOriginRequest } from "@/server/auth/request-origin";
import { requireAdminSession } from "@/server/auth/session";
import { commitUploadedMedia } from "@/server/cms/media";
import { createNeonSqlClient } from "@/server/db/neon";
import { apiErrorFromUnknown, apiSuccess } from "@/server/http/api-response";

export async function POST(request: Request): Promise<Response> {
  try {
    assertSameOriginRequest(request);
    const admin = await requireAdminSession();

    let body: Record<string, unknown>;
    try {
      body = (await request.json()) as Record<string, unknown>;
    } catch {
      throw new AppError({
        code: ERROR_CODES.VALIDATION_ERROR,
        publicMessage: "Invalid JSON request body.",
        internalMessage: "Failed to parse JSON body on POST /api/admin/media/commit.",
      });
    }

    const key = typeof body.key === "string" ? body.key : "";
    const filename = typeof body.filename === "string" ? body.filename : "";
    const contentType = typeof body.contentType === "string" ? body.contentType : "";
    const altText = typeof body.altText === "string" ? body.altText : "";
    const caption = typeof body.caption === "string" ? body.caption : "";

    const sql = createNeonSqlClient();
    const item = await commitUploadedMedia(sql, {
      key,
      filename,
      contentType,
      altText,
      caption,
      actorId: admin.id,
      actorName: admin.name,
    });

    return apiSuccess(
      { item },
      { status: 201, headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "admin.media.commit.failed" });
  }
}
