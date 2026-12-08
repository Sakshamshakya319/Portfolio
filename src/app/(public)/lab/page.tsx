import type { Metadata } from "next";
import Link from "next/link";
import { getAllExperiments } from "@/features/lab/data/experiments";
import { buildLabExperimentPath } from "@/lib/routes/paths";

export const metadata: Metadata = {
  title: "Developer Lab",
  description:
    "Interactive geometry projections, OKLCH surface studies, and technical UI experiments by Saksham Shakya.",
};

export default function LabPage() {
  const experiments = getAllExperiments();

  return (
    <div className="divide-y divide-border-subtle">
      <section className="relative py-14 sm:py-18">
        <div
          aria-hidden="true"
          className="archive-grid-surface pointer-events-none absolute inset-0"
        />
        <div className="editorial-container relative space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-primary">
            Developer Lab
          </p>
          <h1 className="text-section-heading max-w-4xl text-text-primary sm:text-5xl">
            Interactive geometry, tokens & technical UI studies.
          </h1>
          <p className="max-w-[64ch] text-base leading-relaxed text-text-secondary sm:text-[17px]">
            Focused creative coding studies separating working interactive sandboxes from upcoming WebGL concepts cleanly.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="editorial-container grid gap-6 md:grid-cols-3">
          {experiments.map((experiment) => (
            <Link
              key={experiment.slug}
              className="group flex flex-col justify-between rounded-sm border border-border-subtle bg-bg-surface p-6 transition-colors hover:border-border-strong"
              href={buildLabExperimentPath(experiment.slug)}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-sm border px-2.5 py-0.5 text-[11px] font-medium ${
                      experiment.status === "Interactive"
                        ? "border-status-success-border bg-status-success-bg text-status-success"
                        : "border-border-subtle bg-bg-base text-text-tertiary"
                    }`}
                  >
                    {experiment.status}
                  </span>
                </div>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-text-primary transition-colors group-hover:text-accent-primary">
                  {experiment.title}
                </h2>
                <p className="text-sm leading-relaxed text-text-secondary">
                  {experiment.tagline}
                </p>
              </div>

              <div className="mt-6 space-y-4 border-t border-border-subtle pt-4">
                <ul className="flex flex-wrap gap-1.5">
                  {experiment.stack.map((item) => (
                    <li
                      key={item}
                      className="rounded-sm bg-bg-base px-2 py-0.5 text-[11px] text-text-tertiary"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-accent-primary transition-colors group-hover:text-accent-hover">
                  <span>Open study</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
