import { redirect } from "next/navigation";
import { IMPLEMENTED_ADMIN_ROUTES } from "@/constants/routes";
import { BlogManagementTable } from "@/features/admin/components/blog-management-table";
import { getVerifiedAdminSession } from "@/server/auth/session";
import { listAdminArticles } from "@/server/cms/articles";
import { createNeonSqlClient } from "@/server/db/neon";

export const dynamic = "force-dynamic";

export default async function AdminBlogPage() {
  const admin = await getVerifiedAdminSession();
  if (!admin) {
    redirect(IMPLEMENTED_ADMIN_ROUTES.login);
  }

  const sql = createNeonSqlClient();
  const articles = await listAdminArticles(sql, { sort: "updated_desc" });

  return <BlogManagementTable initialArticles={articles} />;
}
