import { redirect } from "next/navigation";
import { IMPLEMENTED_ADMIN_ROUTES } from "@/constants/routes";
import { AdminLoginExperience } from "@/features/admin/components/admin-login-experience";
import { hasSensitiveAuthQueryKey } from "@/lib/auth/sensitive-auth-query";
import { resolveSafeInternalRedirect } from "@/lib/routes/paths";
import { getVerifiedAdminSession } from "@/server/auth/session";

export const dynamic = "force-dynamic";

type AdminLoginPageProps = Readonly<{
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}>;

export default async function AdminLoginPage({ searchParams }: AdminLoginPageProps) {
  const params = await searchParams;
  if (hasSensitiveAuthQueryKey(params)) {
    redirect("/admin/login");
  }

  const admin = await getVerifiedAdminSession();
  if (admin) {
    redirect(IMPLEMENTED_ADMIN_ROUTES.dashboard);
  }

  const rawNext = typeof params.next === "string" ? params.next : null;
  const candidateRedirect = resolveSafeInternalRedirect(
    rawNext,
    IMPLEMENTED_ADMIN_ROUTES.dashboard,
  );
  const redirectTo = candidateRedirect.startsWith("/admin")
    ? candidateRedirect
    : IMPLEMENTED_ADMIN_ROUTES.dashboard;

  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

  return <AdminLoginExperience redirectTo={redirectTo} turnstileSiteKey={siteKey} />;
}
