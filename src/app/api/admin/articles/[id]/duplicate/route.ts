import { revalidatePath } from "next/cache";
import { assertSameOriginRequest } from "@/server/auth/request-origin";
import { requireAdminSession } from "@/server/auth/session";
import { duplicateAdminArticle } from "@/server/cms/articles";
import { createNeonSqlClient } from "@/server/db/neon";
import { apiErrorFromUnknown, apiSuccess } from "@/server/http/api-response";

export async function POST(
  request: Request,
  { params }: Readonly<{ params: Promise<{ id: string }> }>,
): Promise<Response> {
  try {
    assertSameOriginRequest(request);
    const admin = await requireAdminSession();
    const { id } = await params;

    const sql = createNeonSqlClient();
    const article = await duplicateAdminArticle(sql, {
      id,
      actorId: admin.id,
      actorName: admin.name,
    });

    revalidatePath("/admin");
    revalidatePath("/admin/blog");
    return apiSuccess(
      { article },
      { status: 201, headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "admin.articles.duplicate.failed" });
  }
}
