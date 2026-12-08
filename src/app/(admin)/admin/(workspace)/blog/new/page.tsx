import { redirect } from "next/navigation";
import { IMPLEMENTED_ADMIN_ROUTES } from "@/constants/routes";
import { BlogArticleWorkspace } from "@/features/admin/components/blog-article-workspace";
import { getVerifiedAdminSession } from "@/server/auth/session";

export const dynamic = "force-dynamic";

export default async function AdminNewBlogArticlePage() {
  const admin = await getVerifiedAdminSession();
  if (!admin) {
    redirect(IMPLEMENTED_ADMIN_ROUTES.login);
  }

  return <BlogArticleWorkspace initialArticle={null} />;
}
