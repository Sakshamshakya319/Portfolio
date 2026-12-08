import { redirect } from "next/navigation";
import { IMPLEMENTED_ADMIN_ROUTES } from "@/constants/routes";
import { SiteProfileForm } from "@/features/admin/components/site-profile-form";
import { getVerifiedAdminSession } from "@/server/auth/session";
import { getCmsSiteProfile } from "@/server/cms/profile";
import { createNeonSqlClient } from "@/server/db/neon";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const admin = await getVerifiedAdminSession();
  if (!admin) {
    redirect(IMPLEMENTED_ADMIN_ROUTES.login);
  }

  const sql = createNeonSqlClient();
  const profile = await getCmsSiteProfile(sql);

  return <SiteProfileForm initialProfile={profile} mode="settings" />;
}
