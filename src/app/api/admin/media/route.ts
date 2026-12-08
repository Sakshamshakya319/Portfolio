import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";
import { assertSameOriginRequest } from "@/server/auth/request-origin";
import { requireAdminSession } from "@/server/auth/session";
import {
  deleteAdminMediaAsset,
  listAdminMediaLibrary,
  updateAdminMediaMetadata,
} from "@/server/cms/media";
import { createNeonSqlClient } from "@/server/db/neon";
import { apiErrorFromUnknown, apiSuccess } from "@/server/http/api-response";

export async function GET(request: Request): Promise<Response> {
  try {
    await requireAdminSession();
    const url = new URL(request.url);
    const search = url.searchParams.get("search") ?? undefined;
    const rawKind = url.searchParams.get("kind");
    const kind = rawKind === "image" || rawKind === "document" ? rawKind : "all";

    const sql = createNeonSqlClient();
    const library = await listAdminMediaLibrary(sql, { search, kind });
    return apiSuccess(library, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "admin.media.list.failed" });
  }
}

export async function PATCH(request: Request): Promise<Response> {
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
        internalMessage: "Failed to parse JSON body on PATCH /api/admin/media.",
      });
    }

    const key = typeof body.key === "string" ? body.key : "";
    const altText = typeof body.altText === "string" ? body.altText : "";
    const caption = typeof body.caption === "string" ? body.caption : "";

    const sql = createNeonSqlClient();
    const item = await updateAdminMediaMetadata(sql, {
      key,
      altText,
      caption,
      actorId: admin.id,
      actorName: admin.name,
    });
    return apiSuccess({ item }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "admin.media.update.failed" });
  }
}

export async function DELETE(request: Request): Promise<Response> {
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
        internalMessage: "Failed to parse JSON body on DELETE /api/admin/media.",
      });
    }

    const key = typeof body.key === "string" ? body.key : "";
    const force = body.force === true;

    const sql = createNeonSqlClient();
    await deleteAdminMediaAsset(sql, {
      key,
      force,
      actorId: admin.id,
      actorName: admin.name,
    });

    return apiSuccess({ deleted: true, key }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "admin.media.delete.failed" });
  }
}
