import { revalidatePath } from "next/cache";
import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";
import { assertSameOriginRequest } from "@/server/auth/request-origin";
import { requireAdminSession } from "@/server/auth/session";
import { publishResumeVersion } from "@/server/cms/resume";
import { createNeonSqlClient } from "@/server/db/neon";
import { apiErrorFromUnknown, apiSuccess } from "@/server/http/api-response";

export const dynamic = "force-dynamic";

export async function POST(request: Request): Promise<Response> {
  try {
    assertSameOriginRequest(request);
    const admin = await requireAdminSession();
    const body: Record<string, unknown> = await request.json();
    const id = typeof body.id === "string" ? body.id : "";
    if (!/^[0-9a-f-]{36}$/i.test(id)) {
      throw new AppError({
        code: ERROR_CODES.VALIDATION_ERROR,
        publicMessage: "Select a valid résumé version.",
        internalMessage: "Invalid résumé version id for publication.",
      });
    }
    const version = await publishResumeVersion(createNeonSqlClient(), id, {
      id: admin.id,
      name: admin.name,
    });
    revalidatePath("/resume");
    return apiSuccess({ version }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "admin.resume.publish.failed" });
  }
}
