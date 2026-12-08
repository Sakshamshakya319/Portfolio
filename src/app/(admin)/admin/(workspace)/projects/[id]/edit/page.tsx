import { notFound, redirect } from "next/navigation";
import { IMPLEMENTED_ADMIN_ROUTES } from "@/constants/routes";
import { ProjectEditorForm } from "@/features/admin/components/project-editor-form";
import { getVerifiedAdminSession } from "@/server/auth/session";
import { getAdminProjectById } from "@/server/cms/projects";
import { createNeonSqlClient } from "@/server/db/neon";

export const dynamic = "force-dynamic";

export default async function AdminEditProjectPage({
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
  const project = await getAdminProjectById(sql, id);
  if (!project) {
    notFound();
  }

  return <ProjectEditorForm initialProject={project} />;
}
