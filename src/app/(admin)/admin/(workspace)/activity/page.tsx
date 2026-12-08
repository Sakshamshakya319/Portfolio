import { Activity } from "lucide-react";
import { redirect } from "next/navigation";
import { IMPLEMENTED_ADMIN_ROUTES } from "@/constants/routes";
import { getVerifiedAdminSession } from "@/server/auth/session";
import { listCmsActivity } from "@/server/cms/activity";
import { createNeonSqlClient } from "@/server/db/neon";

export const dynamic = "force-dynamic";

export default async function AdminActivityPage() {
  const admin = await getVerifiedAdminSession();
  if (!admin) {
    redirect(IMPLEMENTED_ADMIN_ROUTES.login);
  }

  const sql = createNeonSqlClient();
  const events = await listCmsActivity(sql, { limit: 100 });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-[#171A17]">
          Workspace Activity
        </h1>
        <p className="mt-1 text-sm text-[#545954]">
          Genuine audit timeline of article, project, media, and settings mutations in Neon Postgres.
        </p>
      </div>

      {events.length === 0 ? (
        <div className="rounded-md border border-[#E2E5E0] bg-white p-12 text-center">
          <Activity aria-hidden="true" className="mx-auto h-9 w-9 text-[#838882]" />
          <p className="mt-3 text-sm font-medium text-[#171A17]">
            No activity recorded yet
          </p>
          <p className="mt-1 text-xs text-[#545954]">
            Actions performed across Blog Posts, Projects, Media Library, or Settings will be logged here.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-md border border-[#E2E5E0] bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E2E5E0] bg-[#FAFBF9] font-mono text-[11px] uppercase tracking-wider text-[#545954]">
                <th className="px-4 py-3 font-medium">Action</th>
                <th className="px-4 py-3 font-medium">Entity</th>
                <th className="px-4 py-3 font-medium">Actor</th>
                <th className="px-4 py-3 font-medium">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E5E0]">
              {events.map((ev) => (
                <tr className="hover:bg-[#F7F8F6]" key={ev.id}>
                  <td className="px-4 py-3 font-mono text-xs text-[#25372D]">
                    {ev.action}
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-medium text-[#171A17]">{ev.entityTitle}</span>
                    <span className="ml-2 font-mono text-[11px] text-[#545954]">
                      ({ev.entityType})
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#545954]">{ev.actorName}</td>
                  <td className="px-4 py-3 font-mono text-xs text-[#545954]">
                    {new Date(ev.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
