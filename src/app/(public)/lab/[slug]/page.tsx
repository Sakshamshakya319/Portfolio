import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IMPLEMENTED_PUBLIC_ROUTES } from "@/constants/routes";
import { LatticeExplorer } from "@/features/lab/components/lattice-explorer";
import { OklchSurfaceInspector } from "@/features/lab/components/oklch-surface-inspector";
import {
  getAllExperiments,
  getExperimentBySlug,
} from "@/features/lab/data/experiments";

type Props = Readonly<{
  params: Promise<{ slug: string }>;
}>;

export function generateStaticParams() {
  return getAllExperiments().map((experiment) => ({ slug: experiment.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const experiment = getExperimentBySlug(slug);

  if (!experiment) {
    return { title: "Lab Study Not Found" };
  }

  return {
    title: experiment.title,
    description: experiment.tagline,
  };
}

export default async function LabExperimentPage({ params }: Props) {
  const { slug } = await params;
  const experiment = getExperimentBySlug(slug);

  if (!experiment) {
    notFound();
  }

  return (
    <article className="divide-y divide-border-subtle">
      <section className="relative py-12 sm:py-16">
        <div
          aria-hidden="true"
          className="archive-grid-surface pointer-events-none absolute inset-0"
        />
        <div className="editorial-container relative space-y-5">
          <Link
            className="inline-flex min-h-11 items-center text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
            href={IMPLEMENTED_PUBLIC_ROUTES.lab}
          >
            ← Back to Developer Lab
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span
              className={`rounded-sm border px-2.5 py-0.5 font-medium ${
                experiment.status === "Interactive"
                  ? "border-status-success-border bg-status-success-bg text-status-success"
                  : "border-border-subtle bg-bg-surface text-text-tertiary"
              }`}
            >
              {experiment.status}
            </span>
          </div>

          <h1 className="text-section-heading max-w-4xl text-text-primary sm:text-5xl">
            {experiment.title}
          </h1>
          <p className="text-editorial-lead max-w-3xl text-text-secondary">
            {experiment.tagline}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="editorial-container space-y-10">
          {experiment.kind === "lattice" ? <LatticeExplorer /> : null}
          {experiment.kind === "oklch" ? <OklchSurfaceInspector /> : null}
          {experiment.kind === "webgl-concept" ? (
            <div className="rounded-sm border border-border-subtle bg-bg-surface p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text-tertiary">
                Concept Brief
              </p>
              <p className="mt-3 max-w-[64ch] text-base leading-relaxed text-text-secondary">
                This WebGL2 shader concept is documented prior to implementation so frame-budget guards and reduced-motion fallbacks are verified before any canvas mounts.
              </p>
            </div>
          ) : null}

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="max-w-[64ch] space-y-3 lg:col-span-7">
              <h2 className="font-display text-2xl font-semibold text-text-primary">
                Study Notes
              </h2>
              <p className="text-base leading-relaxed text-text-secondary">
                {experiment.summary}
              </p>
            </div>

            <div className="space-y-3 rounded-sm border border-border-subtle bg-bg-surface p-6 lg:col-span-5">
              <h2 className="font-display text-lg font-semibold text-text-primary">
                Implementation Observations
              </h2>
              <ul className="space-y-2 text-sm leading-relaxed text-text-secondary">
                {experiment.notes.map((note) => (
                  <li key={note}>• {note}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
