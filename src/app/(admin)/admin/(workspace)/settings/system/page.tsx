import { AlertTriangle, CheckCircle2, Clock, Server, XCircle } from "lucide-react";
import { redirect } from "next/navigation";
import { IMPLEMENTED_ADMIN_ROUTES } from "@/constants/routes";
import { getVerifiedAdminSession } from "@/server/auth/session";
import {
  collectSystemHealthSnapshot,
  type ServiceCheckStatus,
} from "@/server/cms/system-health";

export const dynamic = "force-dynamic";

function StatusBadge({ status }: Readonly<{ status: ServiceCheckStatus }>) {
  switch (status) {
    case "operational":
      return (
        <span className="inline-flex items-center gap-1 rounded-full border border-[#BBF7D0] bg-[#ECFDF3] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#166534]">
          <CheckCircle2 aria-hidden="true" className="h-3 w-3" />
          <span>Verified Operational</span>
        </span>
      );
    case "configured":
      return (
        <span className="inline-flex items-center gap-1 rounded-full border border-[#FDE68A] bg-[#FEF3C7] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#92400E]">
          <Clock aria-hidden="true" className="h-3 w-3" />
          <span>Configured</span>
        </span>
      );
    case "unavailable":
      return (
        <span className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-red-800">
          <XCircle aria-hidden="true" className="h-3 w-3" />
          <span>Unavailable</span>
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1 rounded-full border border-[#E2E5E0] bg-[#F3F5F2] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#545954]">
          <AlertTriangle aria-hidden="true" className="h-3 w-3" />
          <span>Untested</span>
        </span>
      );
  }
}

export default async function AdminSystemHealthPage() {
  const admin = await getVerifiedAdminSession();
  if (!admin) {
    redirect(IMPLEMENTED_ADMIN_ROUTES.login);
  }

  const snapshot = await collectSystemHealthSnapshot();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#171A17]">
            System Health &amp; Infrastructure
          </h1>
          <p className="mt-1 text-sm text-[#545954]">
            Live server-side probes across Neon Postgres, Neon Auth, S3 object storage,
            email OTP transport, and Cloudflare Workers compatibility.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-md border border-[#E2E5E0] bg-white px-3 py-1.5 font-mono text-xs text-[#545954]">
          <Server aria-hidden="true" className="h-3.5 w-3.5 text-[#25372D]" />
          <span>{snapshot.runtimeEnvironment}</span>
        </div>
      </div>

      {/* Live Service Probes */}
      <div className="grid gap-4 md:grid-cols-2">
        {snapshot.services.map((service) => (
          <div
            className="flex flex-col justify-between gap-3 rounded-md border border-[#E2E5E0] bg-white p-5"
            key={service.id}
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-[#171A17]">
                  {service.name}
                </h2>
                <StatusBadge status={service.status} />
              </div>
              <p className="text-sm font-medium text-[#171A17]">{service.summary}</p>
              <p className="text-xs leading-relaxed text-[#545954]">
                {service.detail}
              </p>
            </div>

            {typeof service.latencyMs === "number" ? (
              <p className="border-t border-[#E2E5E0] pt-2.5 font-mono text-[11px] text-[#545954]">
                Round-trip probe: {service.latencyMs} ms
              </p>
            ) : null}
          </div>
        ))}
      </div>

      {/* Environment Presence Matrix (Zero Raw Secrets Exposed) */}
      <section className="rounded-md border border-[#E2E5E0] bg-white">
        <div className="border-b border-[#E2E5E0] px-5 py-4">
          <h2 className="text-base font-semibold text-[#171A17]">
            Environment Configuration Checklist
          </h2>
          <p className="mt-0.5 text-xs text-[#545954]">
            Confirms variable presence without exposing keys, passwords, or connection strings.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E2E5E0] bg-[#FAFBF9] font-mono text-[11px] uppercase tracking-wider text-[#545954]">
                <th className="px-5 py-2.5 font-medium">Variable</th>
                <th className="px-5 py-2.5 font-medium">Purpose</th>
                <th className="px-5 py-2.5 text-right font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E5E0]">
              {snapshot.environmentFlags.map((flag) => (
                <tr key={flag.key}>
                  <td className="px-5 py-2.5 font-mono text-xs text-[#171A17]">
                    {flag.key}
                  </td>
                  <td className="px-5 py-2.5 text-xs text-[#545954]">
                    {flag.purpose}
                  </td>
                  <td className="px-5 py-2.5 text-right">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                        flag.configured
                          ? "border-[#BBF7D0] bg-[#ECFDF3] text-[#166534]"
                          : "border-red-200 bg-red-50 text-red-800"
                      }`}
                    >
                      {flag.configured ? "Configured" : "Missing"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <p className="font-mono text-[11px] text-[#545954]">
        Last probed at {new Date(snapshot.checkedAt).toLocaleString()}.
      </p>
    </div>
  );
}
