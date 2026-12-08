import { ArrowUpRight, FlaskConical } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { IMPLEMENTED_ADMIN_ROUTES } from "@/constants/routes";
import { getAllExperiments } from "@/features/lab/data/experiments";
import { buildLabExperimentPath } from "@/lib/routes/paths";
import { getVerifiedAdminSession } from "@/server/auth/session";

export const dynamic = "force-dynamic";

export default async function AdminExperimentsPage() {
  const admin = await getVerifiedAdminSession();
  if (!admin) {
    redirect(IMPLEMENTED_ADMIN_ROUTES.login);
  }

  const experiments = getAllExperiments();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-[#171A17]">
          Developer Lab
        </h1>
        <p className="mt-1 text-sm text-[#545954]">
          Overview of interactive geometry and visual studies published on `/lab`.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {experiments.map((exp) => (
          <div
            className="flex flex-col justify-between gap-4 rounded-md border border-[#E2E5E0] bg-white p-5"
            key={exp.slug}
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#545954]">
                  <FlaskConical aria-hidden="true" className="h-3.5 w-3.5 text-[#25372D]" />
                  <span>{exp.kind}</span>
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                    exp.status === "Interactive"
                      ? "border-[#BBF7D0] bg-[#ECFDF3] text-[#166534]"
                      : "border-[#E2E5E0] bg-[#F3F5F2] text-[#545954]"
                  }`}
                >
                  {exp.status}
                </span>
              </div>
              <h2 className="text-base font-semibold text-[#171A17]">{exp.title}</h2>
              <p className="text-xs leading-relaxed text-[#545954]">{exp.tagline}</p>
            </div>

            <Link
              className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-md border border-[#E2E5E0] bg-[#F7F8F6] px-3 text-xs font-medium text-[#171A17] hover:bg-[#EEF1EC]"
              href={buildLabExperimentPath(exp.slug)}
            >
              <span>Inspect live route</span>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
