import type { Metadata } from "next";
import Link from "next/link";
import { IMPLEMENTED_PUBLIC_ROUTES } from "@/constants/routes";
import { AUTHOR_PROFILE } from "@/features/identity/data/profile";

export const metadata: Metadata = {
  title: "Now",
  description:
    "What Saksham Shakya is actively building, exploring, and writing about right now.",
};

export default function NowPage() {
  return (
    <div className="divide-y divide-border-subtle">
      <section className="relative py-14 sm:py-18">
        <div
          aria-hidden="true"
          className="archive-grid-surface pointer-events-none absolute inset-0"
        />
        <div className="editorial-container relative space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-primary">
            Now
          </p>
          <h1 className="text-section-heading max-w-4xl text-text-primary sm:text-5xl">
            Current focus, active exploration & creative direction.
          </h1>
          <p className="max-w-[64ch] text-base leading-relaxed text-text-secondary sm:text-[17px]">
            A concise snapshot of what holds my attention — Always Building.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="editorial-container space-y-10">
          <div className="grid gap-8 md:grid-cols-3">
            {AUTHOR_PROFILE.nowFocus.map((focus) => (
              <div
                key={focus.title}
                className="space-y-2.5 border-t border-border-default pt-5"
              >
                <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-accent-primary">
                  {focus.category}
                </span>
                <h2 className="font-display text-xl font-semibold text-text-primary">
                  {focus.title}
                </h2>
                <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
                  {focus.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 border-t border-border-subtle pt-8">
            <Link
              className="inline-flex min-h-11 items-center justify-center rounded-sm bg-accent-primary px-5 py-2.5 text-sm font-medium text-text-on-accent transition-colors hover:bg-accent-hover"
              href={IMPLEMENTED_PUBLIC_ROUTES.work}
            >
              View Selected Work
            </Link>
            <Link
              className="inline-flex min-h-11 items-center justify-center rounded-sm border border-border-default bg-bg-surface px-5 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-border-strong hover:bg-bg-elevated"
              href={IMPLEMENTED_PUBLIC_ROUTES.contact}
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
