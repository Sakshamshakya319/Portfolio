import { redirect } from "next/navigation";
import { IMPLEMENTED_ADMIN_ROUTES } from "@/constants/routes";
import { ResumeManager } from "@/features/admin/components/resume-manager";
import { getVerifiedAdminSession } from "@/server/auth/session";
import { getResumeProfessionalData, listResumeVersions } from "@/server/cms/resume";
import { listPublishedPublicProjects } from "@/server/cms/projects";
import { createNeonSqlClient } from "@/server/db/neon";

export const dynamic = "force-dynamic";

export default async function AdminResumePage() {
  const admin = await getVerifiedAdminSession();
  if (!admin) redirect(IMPLEMENTED_ADMIN_ROUTES.login);
  const sql = createNeonSqlClient();
  const [professionalData, versions, projects] = await Promise.all([
    getResumeProfessionalData(sql),
    listResumeVersions(sql),
    listPublishedPublicProjects(),
  ]);
  return <ResumeManager initialProfessionalData={professionalData} initialVersions={versions} projects={projects} />;
}
