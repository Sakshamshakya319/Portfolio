import { redirect } from "next/navigation";
import { IMPLEMENTED_ADMIN_ROUTES } from "@/constants/routes";
import { MediaLibraryManager } from "@/features/admin/components/media-library-manager";
import { getVerifiedAdminSession } from "@/server/auth/session";
import { listAdminMediaLibrary } from "@/server/cms/media";
import { createNeonSqlClient } from "@/server/db/neon";

export const dynamic = "force-dynamic";

export default async function AdminMediaPage() {
  const admin = await getVerifiedAdminSession();
  if (!admin) {
    redirect(IMPLEMENTED_ADMIN_ROUTES.login);
  }

  const sql = createNeonSqlClient();
  const library = await listAdminMediaLibrary(sql);

  return <MediaLibraryManager initialItems={library.items} />;
}
