import { KeyRound, Lock, MailCheck, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { IMPLEMENTED_ADMIN_ROUTES } from "@/constants/routes";
import { getVerifiedAdminSession } from "@/server/auth/session";

export const dynamic = "force-dynamic";

export default async function AdminSecuritySettingsPage() {
  const admin = await getVerifiedAdminSession();
  if (!admin) {
    redirect(IMPLEMENTED_ADMIN_ROUTES.login);
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-[#171A17]">
          Authentication &amp; Security
        </h1>
        <p className="mt-1 text-sm text-[#545954]">
          Verified multi-factor administrative access policy protecting Portfolio Studio.
        </p>
      </div>

      <section className="rounded-md border border-[#E2E5E0] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E5E0] pb-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#ECFDF3] text-[#166534]">
              <ShieldCheck aria-hidden="true" className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-base font-semibold text-[#171A17]">
                Active Administrative Session
              </h2>
              <p className="text-xs text-[#545954]">
                Signed in as {admin.name} ({admin.email}) · Verified role:{" "}
                <span className="font-mono font-semibold text-[#166534]">
                  {admin.role ?? "admin"}
                </span>
              </p>
            </div>
          </div>

          <span className="rounded-full border border-[#BBF7D0] bg-[#ECFDF3] px-3 py-1 font-mono text-xs font-medium text-[#166534]">
            HttpOnly · HMAC-SHA256
          </span>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <div className="rounded-md border border-[#E2E5E0] bg-[#F7F8F6] p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#171A17]">
              <KeyRound aria-hidden="true" className="h-4 w-4 text-[#25372D]" />
              <span>Step 1 · Neon Auth</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#545954]">
              Email &amp; password verified via `Auth_URL` plus live `role=&apos;admin&apos;` and
              `emailVerified=true` check in Postgres.
            </p>
          </div>

          <div className="rounded-md border border-[#E2E5E0] bg-[#F7F8F6] p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#171A17]">
              <MailCheck aria-hidden="true" className="h-4 w-4 text-[#25372D]" />
              <span>Step 2 · Single-use OTP</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#545954]">
              Salted SHA-256 6-digit email challenge with 10-minute TTL, 5-attempt lock,
              and 30-second Postgres resend cooldown.
            </p>
          </div>

          <div className="rounded-md border border-[#E2E5E0] bg-[#F7F8F6] p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#171A17]">
              <Lock aria-hidden="true" className="h-4 w-4 text-[#25372D]" />
              <span>Bot Defense · Turnstile</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#545954]">
              Server-side Cloudflare Turnstile verification (`siteverify`) enforced on
              `/api/admin/auth/verify-otp` once 6 digits are entered.
            </p>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-[#E2E5E0] bg-white p-5">
        <div>
          <p className="text-sm font-semibold text-[#171A17]">
            Infrastructure &amp; Runtime Probes
          </p>
          <p className="mt-0.5 text-xs text-[#545954]">
            Inspect live Postgres, S3, and Cloudflare Email Service checks on System Health.
          </p>
        </div>
        <Link
          className="inline-flex min-h-9 items-center rounded-md border border-[#E2E5E0] bg-[#F7F8F6] px-3.5 text-xs font-medium text-[#171A17] hover:bg-[#EEF1EC]"
          href="/admin/settings/system"
        >
          Open System Health →
        </Link>
      </div>
    </div>
  );
}
