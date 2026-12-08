import { revalidatePath } from "next/cache";
import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";
import type { ArticleStatus } from "@/lib/cms/types";
import { assertSameOriginRequest } from "@/server/auth/request-origin";
import { requireAdminSession } from "@/server/auth/session";
import { setAdminArticleStatus } from "@/server/cms/articles";
import { createNeonSqlClient } from "@/server/db/neon";
import { apiErrorFromUnknown, apiSuccess } from "@/server/http/api-response";

type StatusBody = Readonly<{
  status?: unknown;
}>;

export async function POST(
  request: Request,
  { params }: Readonly<{ params: Promise<{ id: string }> }>,
): Promise<Response> {
  try {
    assertSameOriginRequest(request);
    const admin = await requireAdminSession();
    const { id } = await params;

    let body: StatusBody;
    try {
      body = (await request.json()) as StatusBody;
    } catch {
      throw new AppError({
        code: ERROR_CODES.VALIDATION_ERROR,
        publicMessage: "Invalid JSON request body.",
        internalMessage: "Failed to parse JSON body on article status update.",
      });
    }

    const rawStatus = typeof body.status === "string" ? body.status : "";
    if (
      rawStatus !== "draft" &&
      rawStatus !== "published" &&
      rawStatus !== "archived"
    ) {
      throw new AppError({
        code: ERROR_CODES.VALIDATION_ERROR,
        publicMessage: "Status must be draft, published, or archived.",
        internalMessage: `Invalid status value: ${rawStatus}`,
      });
    }

    const sql = createNeonSqlClient();
    const article = await setAdminArticleStatus(sql, {
      id,
      status: rawStatus as ArticleStatus,
      actorId: admin.id,
      actorName: admin.name,
    });

    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath(`/blog/${article.slug}`);
    revalidatePath("/sitemap.xml");
    revalidatePath("/admin");
    revalidatePath("/admin/blog");

    return apiSuccess({ article }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "admin.articles.status.failed" });
  }
}
