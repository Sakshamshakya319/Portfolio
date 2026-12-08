import { revalidatePath } from "next/cache";
import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";
import { assertSameOriginRequest } from "@/server/auth/request-origin";
import { requireAdminSession } from "@/server/auth/session";
import {
  deleteAdminArticle,
  getAdminArticleById,
  updateAdminArticle,
} from "@/server/cms/articles";
import { createNeonSqlClient } from "@/server/db/neon";
import { apiErrorFromUnknown, apiSuccess } from "@/server/http/api-response";

type ArticleIdProps = Readonly<{
  params: Promise<{ id: string }>;
}>;

export async function GET(
  _request: Request,
  { params }: ArticleIdProps,
): Promise<Response> {
  try {
    await requireAdminSession();
    const { id } = await params;
    const sql = createNeonSqlClient();
    const article = await getAdminArticleById(sql, id);
    if (!article) {
      throw new AppError({
        code: ERROR_CODES.NOT_FOUND,
        publicMessage: "Article not found.",
        internalMessage: `Missing article ${id} on GET.`,
      });
    }
    return apiSuccess({ article }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "admin.articles.get.failed" });
  }
}

type UpdateArticleBody = Readonly<{
  expectedRevision?: unknown;
  title?: unknown;
  slug?: unknown;
  subtitle?: unknown;
  excerpt?: unknown;
  category?: unknown;
  tags?: unknown;
  contentJson?: unknown;
  coverMediaKey?: unknown;
  coverMediaAlt?: unknown;
  seoTitle?: unknown;
  seoDescription?: unknown;
  ogImageKey?: unknown;
  canonicalUrl?: unknown;
  isAutosave?: unknown;
}>;

export async function PATCH(
  request: Request,
  { params }: ArticleIdProps,
): Promise<Response> {
  try {
    assertSameOriginRequest(request);
    const admin = await requireAdminSession();
    const { id } = await params;

    let body: UpdateArticleBody;
    try {
      body = (await request.json()) as UpdateArticleBody;
    } catch {
      throw new AppError({
        code: ERROR_CODES.VALIDATION_ERROR,
        publicMessage: "Invalid JSON request body.",
        internalMessage: "Failed to parse JSON body on PATCH /api/admin/articles/[id].",
      });
    }

    const expectedRevision =
      typeof body.expectedRevision === "number" && Number.isInteger(body.expectedRevision)
        ? body.expectedRevision
        : 0;
    if (expectedRevision <= 0) {
      throw new AppError({
        code: ERROR_CODES.VALIDATION_ERROR,
        publicMessage: "Missing valid article revision for save.",
        internalMessage: "Invalid expectedRevision on PATCH /api/admin/articles/[id].",
      });
    }

    const sql = createNeonSqlClient();
    const article = await updateAdminArticle(sql, {
      id,
      expectedRevision,
      title: typeof body.title === "string" ? body.title : undefined,
      slug: typeof body.slug === "string" ? body.slug : undefined,
      subtitle: typeof body.subtitle === "string" ? body.subtitle : undefined,
      excerpt: typeof body.excerpt === "string" ? body.excerpt : undefined,
      category: typeof body.category === "string" ? body.category : undefined,
      tags: Array.isArray(body.tags)
        ? body.tags.filter((t): t is string => typeof t === "string")
        : undefined,
      contentJson: body.contentJson,
      coverMediaKey:
        typeof body.coverMediaKey === "string" || body.coverMediaKey === null
          ? body.coverMediaKey
          : undefined,
      coverMediaAlt:
        typeof body.coverMediaAlt === "string" ? body.coverMediaAlt : undefined,
      seoTitle: typeof body.seoTitle === "string" ? body.seoTitle : undefined,
      seoDescription:
        typeof body.seoDescription === "string" ? body.seoDescription : undefined,
      ogImageKey:
        typeof body.ogImageKey === "string" || body.ogImageKey === null
          ? body.ogImageKey
          : undefined,
      canonicalUrl:
        typeof body.canonicalUrl === "string" ? body.canonicalUrl : undefined,
      isAutosave: body.isAutosave === true,
      actorId: admin.id,
      actorName: admin.name,
    });

    if (article.status === "published") {
      revalidatePath("/");
      revalidatePath("/blog");
      revalidatePath(`/blog/${article.slug}`);
      revalidatePath("/sitemap.xml");
    }

    return apiSuccess({ article }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "admin.articles.update.failed" });
  }
}

export async function DELETE(
  request: Request,
  { params }: ArticleIdProps,
): Promise<Response> {
  try {
    assertSameOriginRequest(request);
    const admin = await requireAdminSession();
    const { id } = await params;

    const sql = createNeonSqlClient();
    await deleteAdminArticle(sql, {
      id,
      actorId: admin.id,
      actorName: admin.name,
    });

    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath("/sitemap.xml");
    revalidatePath("/admin");
    revalidatePath("/admin/blog");
    return apiSuccess({ deleted: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "admin.articles.delete.failed" });
  }
}
