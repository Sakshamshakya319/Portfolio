import { revalidatePath } from "next/cache";
import { assertSameOriginRequest } from "@/server/auth/request-origin";
import { requireAdminSession } from "@/server/auth/session";
import {
  getResumeProfessionalData,
  listResumeVersions,
  updateResumeProfessionalData,
} from "@/server/cms/resume";
import { listPublishedPublicProjects } from "@/server/cms/projects";
import { createNeonSqlClient } from "@/server/db/neon";
import { apiErrorFromUnknown, apiSuccess } from "@/server/http/api-response";

export const dynamic = "force-dynamic";

export async function GET(): Promise<Response> {
  try {
    await requireAdminSession();
    const sql = createNeonSqlClient();
    const [professionalData, versions, projects] = await Promise.all([
      getResumeProfessionalData(sql),
      listResumeVersions(sql),
      listPublishedPublicProjects(),
    ]);
    return apiSuccess({ professionalData, versions, projects }, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "admin.resume.get.failed" });
  }
}

export async function PATCH(request: Request): Promise<Response> {
  try {
    assertSameOriginRequest(request);
    const admin = await requireAdminSession();
    const body: unknown = await request.json();
    const professionalData = await updateResumeProfessionalData(
      createNeonSqlClient(),
      body,
      { id: admin.id, name: admin.name },
    );
    revalidatePath("/resume");
    revalidatePath("/about");
    return apiSuccess({ professionalData }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "admin.resume.profile.update.failed" });
  }
}
