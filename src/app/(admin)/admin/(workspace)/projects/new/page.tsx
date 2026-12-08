import { redirect } from "next/navigation";
import { IMPLEMENTED_ADMIN_ROUTES } from "@/constants/routes";
import { ProjectEditorForm } from "@/features/admin/components/project-editor-form";
import { getVerifiedAdminSession } from "@/server/auth/session";

export const dynamic = "force-dynamic";

export default async function AdminNewProjectPage() {
  const admin = await getVerifiedAdminSession();
  if (!admin) {
    redirect(IMPLEMENTED_ADMIN_ROUTES.login);
  }

  return <ProjectEditorForm initialProject={null} />;
}
