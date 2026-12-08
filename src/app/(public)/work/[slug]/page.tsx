import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IMPLEMENTED_PUBLIC_ROUTES } from "@/constants/routes";
import { ProjectPreviewArtwork } from "@/features/projects/components/project-preview-artwork";
import {
  getProjectBySlug,
  type ProjectRecord,
} from "@/features/projects/data/projects";
import { buildProjectDetailPath } from "@/lib/routes/paths";
import {
  getPublishedPublicProjectBySlug,
  listPublishedPublicProjects,
  normalizePublicProjectCategory,
} from "@/server/cms/projects";

export const dynamic = "force-dynamic";

type Props = Readonly<{
  params: Promise<{ slug: string }>;
}>;

async function resolvePublicProject(slug: string): Promise<ProjectRecord | null> {
  const cms = await getPublishedPublicProjectBySlug(slug);
  if (!cms) {
    return null;
  }
  const seed = getProjectBySlug(slug);
  return {
    slug: cms.slug,
    title: cms.title,
    tagline: cms.tagline,
    category: normalizePublicProjectCategory(cms.category),
    featured: cms.featured,
    statusLabel: cms.statusLabel,
    role: cms.role,
    timeframe: cms.timeframe,
    previewImage: cms.previewImage || seed?.previewImage || "/images/projects/living-portfolio-preview.jpg",
    previewAlt: cms.previewAlt || cms.title,
    previewCaption: cms.previewCaption || cms.tagline,
    secondaryVisual: seed?.secondaryVisual,
    summary: cms.summary,
    problemStatement: cms.problemStatement,
    approach: cms.approach,
    highlights: cms.highlights,
    architectureNotes: cms.architectureNotes,
    stack: cms.stack,
    outcomeNote: cms.outcomeNote,
    availabilityNote: cms.availabilityNote,
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await resolvePublicProject(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.tagline,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = await resolvePublicProject(slug);

  if (!project) {
    notFound();
  }

  const allPublished = await listPublishedPublicProjects();
  const related = allPublished
    .filter((p) => p.slug !== project.slug)
    .slice(0, 2);

  return (
    <article className="divide-y divide-border-subtle">
      <section className="relative py-12 sm:py-16">
        <div
          aria-hidden="true"
          className="archive-grid-surface pointer-events-none absolute inset-0"
        />
        <div className="editorial-container relative space-y-6">
          <Link
            className="inline-flex min-h-11 items-center text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
            href={IMPLEMENTED_PUBLIC_ROUTES.work}
          >
            ← Back to Work
          </Link>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="space-y-4 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
                <span className="text-accent-primary">{project.category}</span>
                <span aria-hidden="true" className="text-text-muted">
                  ·
                </span>
                <span className="text-text-tertiary">{project.statusLabel}</span>
              </div>
              <h1 className="text-section-heading text-text-primary sm:text-5xl">
                {project.title}
              </h1>
              <p className="text-editorial-lead max-w-2xl text-text-secondary">
                {project.tagline}
              </p>
            </div>

            <dl className="space-y-3 rounded-sm border border-border-subtle bg-bg-surface p-5 text-sm lg:col-span-4">
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-text-tertiary">
                  Role
                </dt>
                <dd className="mt-1 text-text-primary">{project.role}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-text-tertiary">
                  Scope
                </dt>
                <dd className="mt-1 text-text-primary">{project.timeframe}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-text-tertiary">
                  Availability
                </dt>
                <dd className="mt-1 text-text-secondary">{project.availabilityNote}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="editorial-container grid gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <div>
              <ProjectPreviewArtwork priority project={project} />
            </div>

            <div className="max-w-[66ch] space-y-3">
              <h2 className="font-display text-2xl font-semibold text-text-primary">
                Overview
              </h2>
              <p className="text-base leading-relaxed text-text-secondary sm:text-[17px]">
                {project.summary}
              </p>
            </div>

            <div className="max-w-[66ch] space-y-3">
              <h2 className="font-display text-2xl font-semibold text-text-primary">
                Problem Context
              </h2>
              <p className="text-base leading-relaxed text-text-secondary sm:text-[17px]">
                {project.problemStatement}
              </p>
            </div>

            <div className="max-w-[66ch] space-y-3">
              <h2 className="font-display text-2xl font-semibold text-text-primary">
                Engineering & Design Approach
              </h2>
              <p className="text-base leading-relaxed text-text-secondary sm:text-[17px]">
                {project.approach}
              </p>
            </div>

            {project.secondaryVisual ? (
              <figure className="overflow-hidden rounded-sm border border-border-subtle bg-bg-surface">
                <div className="flex aspect-[16/10] items-center justify-center bg-bg-sunken">
                  <Image
                    alt={project.secondaryVisual.alt}
                    className={
                      project.secondaryVisual.src.endsWith("emblem.png")
                        ? "h-64 w-64 object-contain"
                        : "h-full w-full object-cover object-top"
                    }
                    height={800}
                    src={project.secondaryVisual.src}
                    width={1280}
                  />
                </div>
                <figcaption className="border-t border-border-subtle px-5 py-3 text-xs text-text-tertiary">
                  {project.secondaryVisual.caption}
                </figcaption>
              </figure>
            ) : null}

            <div className="space-y-4">
              <h2 className="font-display text-2xl font-semibold text-text-primary">
                Key Highlights
              </h2>
              <ul className="space-y-3">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3 border-l-2 border-accent-primary pl-4 text-sm leading-relaxed text-text-secondary sm:text-base"
                  >
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="space-y-3 rounded-sm border border-border-subtle bg-bg-surface p-6">
              <h2 className="font-display text-lg font-semibold text-text-primary">
                Architecture Notes
              </h2>
              <ul className="space-y-2.5 text-sm leading-relaxed text-text-secondary">
                {project.architectureNotes.map((note) => (
                  <li key={note}>• {note}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 rounded-sm border border-border-subtle bg-bg-surface p-6">
              <h2 className="font-display text-lg font-semibold text-text-primary">
                Stack & Foundations
              </h2>
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-sm border border-border-subtle bg-bg-base px-2.5 py-1 text-xs text-text-secondary"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2 rounded-sm border border-border-subtle bg-bg-sunken p-6">
              <h2 className="font-display text-base font-semibold text-text-primary">
                Status & Verification Note
              </h2>
              <p className="text-sm leading-relaxed text-text-tertiary">
                {project.outcomeNote}
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section aria-labelledby="related-projects-title" className="bg-bg-sunken/55 py-12 sm:py-16">
        <div className="editorial-container space-y-6">
          <h2
            className="font-display text-2xl font-semibold text-text-primary"
            id="related-projects-title"
          >
            More Case Studies
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                className="rounded-sm border border-border-subtle bg-bg-base p-6 transition-colors hover:border-border-strong"
                href={buildProjectDetailPath(item.slug)}
              >
                <span className="text-xs font-medium text-accent-primary">{item.category}</span>
                <h3 className="mt-1.5 font-display text-xl font-semibold text-text-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {item.tagline}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
