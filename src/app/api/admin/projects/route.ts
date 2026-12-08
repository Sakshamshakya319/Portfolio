import { revalidatePath } from "next/cache";
import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";
import type { ProjectStatus } from "@/lib/cms/types";
import { assertSameOriginRequest } from "@/server/auth/request-origin";
import { requireAdminSession } from "@/server/auth/session";
import { createAdminProject, listAdminProjects } from "@/server/cms/projects";
import { createNeonSqlClient } from "@/server/db/neon";
import { apiErrorFromUnknown, apiSuccess } from "@/server/http/api-response";

export async function GET(): Promise<Response> {
  try {
    await requireAdminSession();
    const sql = createNeonSqlClient();
    const projects = await listAdminProjects(sql);
    return apiSuccess({ projects }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "admin.projects.list.failed" });
  }
}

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
        internalMessage: "Failed to parse JSON body on POST /api/admin/projects.",
      });
    }

    const rawStatus = typeof body.status === "string" ? body.status : "published";
    const status: ProjectStatus =
      rawStatus === "draft" || rawStatus === "archived" ? rawStatus : "published";

    const sql = createNeonSqlClient();
    const project = await createAdminProject(sql, {
      title: typeof body.title === "string" ? body.title : "",
      slug: typeof body.slug === "string" ? body.slug : undefined,
      tagline: typeof body.tagline === "string" ? body.tagline : undefined,
      category: typeof body.category === "string" ? body.category : undefined,
      featured: body.featured === true,
      status,
      statusLabel: typeof body.statusLabel === "string" ? body.statusLabel : undefined,
      role: typeof body.role === "string" ? body.role : undefined,
      timeframe: typeof body.timeframe === "string" ? body.timeframe : undefined,
      previewImage: typeof body.previewImage === "string" ? body.previewImage : undefined,
      previewAlt: typeof body.previewAlt === "string" ? body.previewAlt : undefined,
      previewCaption:
        typeof body.previewCaption === "string" ? body.previewCaption : undefined,
      summary: typeof body.summary === "string" ? body.summary : undefined,
      problemStatement:
        typeof body.problemStatement === "string" ? body.problemStatement : undefined,
      approach: typeof body.approach === "string" ? body.approach : undefined,
      highlights: Array.isArray(body.highlights)
        ? body.highlights.filter((x): x is string => typeof x === "string")
        : undefined,
      architectureNotes: Array.isArray(body.architectureNotes)
        ? body.architectureNotes.filter((x): x is string => typeof x === "string")
        : undefined,
      stack: Array.isArray(body.stack)
        ? body.stack.filter((x): x is string => typeof x === "string")
        : undefined,
      outcomeNote: typeof body.outcomeNote === "string" ? body.outcomeNote : undefined,
      availabilityNote:
        typeof body.availabilityNote === "string" ? body.availabilityNote : undefined,
      actorId: admin.id,
      actorName: admin.name,
    });

    revalidatePath("/");
    revalidatePath("/work");
    revalidatePath("/sitemap.xml");
    revalidatePath("/admin");
    revalidatePath("/admin/projects");
    return apiSuccess(
      { project },
      { status: 201, headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "admin.projects.create.failed" });
  }
}
