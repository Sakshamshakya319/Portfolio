import { revalidatePath } from "next/cache";
import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";
import type { ProjectStatus } from "@/lib/cms/types";
import { assertSameOriginRequest } from "@/server/auth/request-origin";
import { requireAdminSession } from "@/server/auth/session";
import {
  deleteAdminProject,
  getAdminProjectById,
  updateAdminProject,
} from "@/server/cms/projects";
import { createNeonSqlClient } from "@/server/db/neon";
import { apiErrorFromUnknown, apiSuccess } from "@/server/http/api-response";

type ProjectIdProps = Readonly<{
  params: Promise<{ id: string }>;
}>;

export async function GET(
  _request: Request,
  { params }: ProjectIdProps,
): Promise<Response> {
  try {
    await requireAdminSession();
    const { id } = await params;
    const sql = createNeonSqlClient();
    const project = await getAdminProjectById(sql, id);
    if (!project) {
      throw new AppError({
        code: ERROR_CODES.NOT_FOUND,
        publicMessage: "Project not found.",
        internalMessage: `Missing project ${id}.`,
      });
    }
    return apiSuccess({ project }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "admin.projects.get.failed" });
  }
}

export async function PATCH(
  request: Request,
  { params }: ProjectIdProps,
): Promise<Response> {
  try {
    assertSameOriginRequest(request);
    const admin = await requireAdminSession();
    const { id } = await params;

    let body: Record<string, unknown>;
    try {
      body = (await request.json()) as Record<string, unknown>;
    } catch {
      throw new AppError({
        code: ERROR_CODES.VALIDATION_ERROR,
        publicMessage: "Invalid JSON request body.",
        internalMessage: "Failed to parse JSON body on PATCH /api/admin/projects/[id].",
      });
    }

    const rawStatus = typeof body.status === "string" ? body.status : undefined;
    const status: ProjectStatus | undefined =
      rawStatus === "draft" || rawStatus === "published" || rawStatus === "archived"
        ? rawStatus
        : undefined;

    const sql = createNeonSqlClient();
    const project = await updateAdminProject(sql, id, {
      title: typeof body.title === "string" ? body.title : "",
      slug: typeof body.slug === "string" ? body.slug : undefined,
      tagline: typeof body.tagline === "string" ? body.tagline : undefined,
      category: typeof body.category === "string" ? body.category : undefined,
      featured: typeof body.featured === "boolean" ? body.featured : undefined,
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
    revalidatePath(`/work/${project.slug}`);
    revalidatePath("/sitemap.xml");
    revalidatePath("/admin");
    revalidatePath("/admin/projects");
    return apiSuccess({ project }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "admin.projects.update.failed" });
  }
}

export async function DELETE(
  request: Request,
  { params }: ProjectIdProps,
): Promise<Response> {
  try {
    assertSameOriginRequest(request);
    const admin = await requireAdminSession();
    const { id } = await params;

    const sql = createNeonSqlClient();
    await deleteAdminProject(sql, id, { id: admin.id, name: admin.name });

    revalidatePath("/");
    revalidatePath("/work");
    revalidatePath("/sitemap.xml");
    revalidatePath("/admin");
    revalidatePath("/admin/projects");
    return apiSuccess({ deleted: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "admin.projects.delete.failed" });
  }
}
