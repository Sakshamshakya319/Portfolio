import { redirect } from "next/navigation";
import { IMPLEMENTED_ADMIN_ROUTES } from "@/constants/routes";
import { ProjectsManager } from "@/features/admin/components/projects-manager";
import { getVerifiedAdminSession } from "@/server/auth/session";
import { listAdminProjects } from "@/server/cms/projects";
import { createNeonSqlClient } from "@/server/db/neon";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  const admin = await getVerifiedAdminSession();
  if (!admin) {
    redirect(IMPLEMENTED_ADMIN_ROUTES.login);
  }

  const sql = createNeonSqlClient();
  const projects = await listAdminProjects(sql);

  return <ProjectsManager initialProjects={projects} />;
}
