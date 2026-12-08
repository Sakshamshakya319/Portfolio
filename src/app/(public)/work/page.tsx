import type { Metadata } from "next";
import { WorkShowcaseGrid } from "@/features/projects/components/work-showcase-grid";
import type { ProjectRecord } from "@/features/projects/data/projects";
import {
  listPublishedPublicProjects,
  normalizePublicProjectCategory,
} from "@/server/cms/projects";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected full-stack platforms, AI & analytics workflows, and edge-native web architectures by Saksham Shakya.",
};

export default async function WorkPage() {
  const cmsProjects = await listPublishedPublicProjects();
  const projects: ProjectRecord[] = cmsProjects.map((p) => ({
    slug: p.slug,
    title: p.title,
    tagline: p.tagline,
    category: normalizePublicProjectCategory(p.category),
    featured: p.featured,
    statusLabel: p.statusLabel,
    role: p.role,
    timeframe: p.timeframe,
    previewImage: p.previewImage || "/images/projects/living-portfolio-preview.jpg",
    previewAlt: p.previewAlt || p.title,
    previewCaption: p.previewCaption || p.tagline,
    summary: p.summary,
    problemStatement: p.problemStatement,
    approach: p.approach,
    highlights: p.highlights,
    architectureNotes: p.architectureNotes,
    stack: p.stack,
    outcomeNote: p.outcomeNote,
    availabilityNote: p.availabilityNote,
  }));

  return (
    <div className="divide-y divide-border-subtle">
      <section className="relative py-14 sm:py-18">
        <div
          aria-hidden="true"
          className="archive-grid-surface pointer-events-none absolute inset-0"
        />
        <div className="editorial-container relative space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-primary">
            Selected Work
          </p>
          <h1 className="text-section-heading max-w-4xl text-text-primary sm:text-5xl">
            Systems designed from product problem to production architecture.
          </h1>
          <p className="max-w-[64ch] text-base leading-relaxed text-text-secondary sm:text-[17px]">
            Each entry documents real product scope, interface screens, and architectural decisions without fabricated telemetry.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="editorial-container">
          <WorkShowcaseGrid projects={projects} />
        </div>
      </section>
    </div>
  );
}
