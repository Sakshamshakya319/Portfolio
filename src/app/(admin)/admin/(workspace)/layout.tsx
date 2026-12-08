import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { StudioShell } from "@/components/layout/studio-shell";
import { IMPLEMENTED_ADMIN_ROUTES } from "@/constants/routes";
import { getVerifiedAdminSession } from "@/server/auth/session";

export const dynamic = "force-dynamic";

/**
 * Protected workspace layout enforcing a verified administrative session before rendering Studio UI.
 */
export default async function AdminWorkspaceLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const admin = await getVerifiedAdminSession();
  if (!admin) {
    redirect(IMPLEMENTED_ADMIN_ROUTES.login);
  }

  return <StudioShell admin={admin}>{children}</StudioShell>;
}
