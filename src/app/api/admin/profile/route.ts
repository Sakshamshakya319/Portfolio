import { revalidatePath } from "next/cache";
import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";
import { assertSameOriginRequest } from "@/server/auth/request-origin";
import { requireAdminSession } from "@/server/auth/session";
import { getCmsSiteProfile, updateCmsSiteProfile } from "@/server/cms/profile";
import { createNeonSqlClient } from "@/server/db/neon";
import { apiErrorFromUnknown, apiSuccess } from "@/server/http/api-response";

export async function GET(): Promise<Response> {
  try {
    await requireAdminSession();
    const sql = createNeonSqlClient();
    const profile = await getCmsSiteProfile(sql);
    return apiSuccess({ profile }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "admin.profile.get.failed" });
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
        internalMessage: "Failed to parse JSON body on PATCH /api/admin/profile.",
      });
    }

    const sql = createNeonSqlClient();
    const profile = await updateCmsSiteProfile(
      sql,
      {
        fullName: typeof body.fullName === "string" ? body.fullName : undefined,
        brandName: typeof body.brandName === "string" ? body.brandName : undefined,
        studioName: typeof body.studioName === "string" ? body.studioName : undefined,
        roleTitle: typeof body.roleTitle === "string" ? body.roleTitle : undefined,
        tagline: typeof body.tagline === "string" ? body.tagline : undefined,
        bio: typeof body.bio === "string" ? body.bio : undefined,
        nowSummary: typeof body.nowSummary === "string" ? body.nowSummary : undefined,
        contactEmail:
          typeof body.contactEmail === "string" ? body.contactEmail : undefined,
        locationLabel:
          typeof body.locationLabel === "string" ? body.locationLabel : undefined,
        availabilityLabel:
          typeof body.availabilityLabel === "string"
            ? body.availabilityLabel
            : undefined,
        defaultSeoTitle:
          typeof body.defaultSeoTitle === "string" ? body.defaultSeoTitle : undefined,
        defaultSeoDescription:
          typeof body.defaultSeoDescription === "string"
            ? body.defaultSeoDescription
            : undefined,
        defaultOgImageKey:
          typeof body.defaultOgImageKey === "string" || body.defaultOgImageKey === null
            ? body.defaultOgImageKey
            : undefined,
        editorCompactSidebar:
          typeof body.editorCompactSidebar === "boolean"
            ? body.editorCompactSidebar
            : undefined,
      },
      { id: admin.id, name: admin.name },
    );

    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/resume");
    revalidatePath("/now");
    revalidatePath("/contact");
    revalidatePath("/admin");
    return apiSuccess({ profile }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "admin.profile.update.failed" });
  }
}
