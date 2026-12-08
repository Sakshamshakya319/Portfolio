import { revalidatePath } from "next/cache";
import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";
import { assertSameOriginRequest } from "@/server/auth/request-origin";
import { requireAdminSession } from "@/server/auth/session";
import {
  createAdminArticle,
  listAdminArticles,
} from "@/server/cms/articles";
import { createNeonSqlClient } from "@/server/db/neon";
import { apiErrorFromUnknown, apiSuccess } from "@/server/http/api-response";

export async function GET(request: Request): Promise<Response> {
  try {
    await requireAdminSession();
    const url = new URL(request.url);
    const search = url.searchParams.get("search") ?? undefined;
    const status = url.searchParams.get("status") ?? undefined;
    const category = url.searchParams.get("category") ?? undefined;
    const rawSort = url.searchParams.get("sort");
    const sort =
      rawSort === "published_desc" || rawSort === "title_asc"
        ? rawSort
        : "updated_desc";

    const sql = createNeonSqlClient();
    const articles = await listAdminArticles(sql, {
      search,
      status,
      category,
      sort,
    });

    return apiSuccess({ articles }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "admin.articles.list.failed" });
  }
}

type CreateArticleBody = Readonly<{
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
}>;

export async function POST(request: Request): Promise<Response> {
  try {
    assertSameOriginRequest(request);
    const admin = await requireAdminSession();

    let body: CreateArticleBody;
    try {
      body = (await request.json()) as CreateArticleBody;
    } catch {
      throw new AppError({
        code: ERROR_CODES.VALIDATION_ERROR,
        publicMessage: "Invalid JSON request body.",
        internalMessage: "Failed to parse JSON body on POST /api/admin/articles.",
      });
    }

    const sql = createNeonSqlClient();
    const article = await createAdminArticle(sql, {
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
      authorId: admin.id,
      authorName: admin.name,
    });

    revalidatePath("/admin");
    revalidatePath("/admin/blog");
    return apiSuccess(
      { article },
      { status: 201, headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "admin.articles.create.failed" });
  }
}
