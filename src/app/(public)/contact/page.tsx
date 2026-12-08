import type { Metadata } from "next";
import Link from "next/link";
import { IMPLEMENTED_PUBLIC_ROUTES } from "@/constants/routes";
import { AUTHOR_PROFILE } from "@/features/identity/data/profile";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Collaboration availability, project inquiry guidelines, and connection status for Saksham Shakya.",
};

export default function ContactPage() {
  return (
    <div className="divide-y divide-border-subtle">
      <section className="relative py-14 sm:py-18">
        <div
          aria-hidden="true"
          className="archive-grid-surface pointer-events-none absolute inset-0"
        />
        <div className="editorial-container relative space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-primary">
            Contact
          </p>
          <h1 className="text-section-heading max-w-4xl text-text-primary sm:text-5xl">
            Let&apos;s build something clear, fast, and enduring.
          </h1>
          <p className="max-w-[64ch] text-base leading-relaxed text-text-secondary sm:text-[17px]">
            {AUTHOR_PROFILE.contactGuidance.availabilitySummary}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="editorial-container grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 rounded-sm border border-border-subtle bg-bg-surface p-6 sm:p-8 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-sm border border-status-success-border bg-status-success-bg px-3 py-1 text-xs font-medium text-status-success">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-status-success"
              />
              <span>{AUTHOR_PROFILE.contactGuidance.availabilityTitle}</span>
            </div>

            <h2 className="font-display text-2xl font-semibold text-text-primary">
              Inquiry Channel Status
            </h2>

            <p className="max-w-[60ch] text-base leading-relaxed text-text-secondary">
              {AUTHOR_PROFILE.contactGuidance.directChannelNote}
            </p>

            <div className="rounded-sm border border-border-subtle bg-bg-sunken p-5 text-sm leading-relaxed text-text-secondary">
              <p className="font-medium text-text-primary">
                Why there is no placeholder form yet
              </p>
              <p className="mt-1.5 text-text-tertiary">
                Rather than rendering an inquiry form that drops submissions into a fake success toast, direct messaging will launch alongside server-side validation, Cloudflare Turnstile protection, and persistent Portfolio Studio inbox storage.
              </p>
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="space-y-3 rounded-sm border border-border-subtle bg-bg-surface p-6">
              <h2 className="font-display text-lg font-semibold text-text-primary">
                Areas of Collaboration
              </h2>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li>• Full-Stack Product Engineering (Next.js & TypeScript)</li>
                <li>• Edge Architecture (Cloudflare Workers & D1)</li>
                <li>• Design Systems & Interactive UI Craft</li>
                <li>• Technical Architecture Reviews & Refactoring</li>
              </ul>
            </div>

            <div className="space-y-3 rounded-sm border border-border-subtle bg-bg-surface p-6">
              <h2 className="font-display text-lg font-semibold text-text-primary">
                Explore Further
              </h2>
              <div className="flex flex-col gap-2">
                <Link
                  className="inline-flex min-h-11 items-center text-sm font-medium text-accent-primary hover:text-accent-hover"
                  href={IMPLEMENTED_PUBLIC_ROUTES.work}
                >
                  Review Selected Case Studies →
                </Link>
                <Link
                  className="inline-flex min-h-11 items-center text-sm font-medium text-accent-primary hover:text-accent-hover"
                  href={IMPLEMENTED_PUBLIC_ROUTES.resume}
                >
                  Open Printable Résumé →
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
