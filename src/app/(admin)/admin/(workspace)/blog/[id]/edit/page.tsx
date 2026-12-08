import { notFound, redirect } from "next/navigation";
import { IMPLEMENTED_ADMIN_ROUTES } from "@/constants/routes";
import { BlogArticleWorkspace } from "@/features/admin/components/blog-article-workspace";
import { getVerifiedAdminSession } from "@/server/auth/session";
import { getAdminArticleById } from "@/server/cms/articles";
import { createNeonSqlClient } from "@/server/db/neon";

export const dynamic = "force-dynamic";

export default async function AdminEditBlogArticlePage({
  params,
}: Readonly<{
  params: Promise<{ id: string }>;
}>) {
  const admin = await getVerifiedAdminSession();
  if (!admin) {
    redirect(IMPLEMENTED_ADMIN_ROUTES.login);
  }

  const { id } = await params;
  const sql = createNeonSqlClient();
  const article = await getAdminArticleById(sql, id);
  if (!article) {
    notFound();
  }

  return <BlogArticleWorkspace initialArticle={article} />;
}
