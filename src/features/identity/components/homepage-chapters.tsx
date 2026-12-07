import Link from "next/link";
import { siteConfig } from "@/config/site";
import { IMPLEMENTED_PUBLIC_ROUTES } from "@/constants/routes";
import { AUTHOR_PROFILE } from "@/features/identity/data/profile";
import {
  estimateReadingMinutes,
  getAllArticles,
} from "@/features/journal/data/articles";
import { getAllExperiments } from "@/features/lab/data/experiments";
import { ProjectPreviewArtwork } from "@/features/projects/components/project-preview-artwork";
import { getFeaturedProjects } from "@/features/projects/data/projects";
import {
  buildJournalArticlePath,
  buildLabExperimentPath,
  buildProjectDetailPath,
} from "@/lib/routes/paths";
import { PolyhedralLatticeSvg } from "./polyhedral-lattice-svg";

/**
 * Curated homepage balancing expressive personal typography,
 * interactive Polyhedral Lattice, proportionate 16:10 Selected Work,
 * and concise routes into About, Journal, Lab, and Contact.
 */
export function HomepageChapters() {
  const featuredProjects = getFeaturedProjects();
  const latestArticles = getAllArticles().slice(0, 2);
  const featuredExperiments = getAllExperiments().slice(0, 2);

  return (
    <div className="divide-y divide-border-subtle">
      {/* 1. Hero */}
      <section
        aria-labelledby="identity-hero-title"
        className="relative overflow-x-clip py-10 sm:py-16 lg:py-20"
      >
        <div
          aria-hidden="true"
          className="archive-grid-surface pointer-events-none absolute inset-0"
        />
        <div className="editorial-container relative grid items-center gap-8 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-5 sm:space-y-6 lg:col-span-8">
            <p className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-[0.14em] text-accent-hover uppercase">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent-primary"
              />
              <span>{siteConfig.brand}</span>
              <span aria-hidden="true" className="text-text-muted">
                ·
              </span>
              <span className="text-text-tertiary">
                {AUTHOR_PROFILE.creativeDirection}
              </span>
            </p>

            <h1
              className="text-hero-display text-text-primary"
              id="identity-hero-title"
            >
              {AUTHOR_PROFILE.fullName}
            </h1>

            <p className="text-editorial-lead max-w-2xl text-text-secondary">
              {AUTHOR_PROFILE.headline}
            </p>

            <p className="max-w-[60ch] text-base leading-relaxed text-text-tertiary sm:text-[17px]">
              {AUTHOR_PROFILE.introStatement}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                className="inline-flex min-h-11 items-center justify-center rounded-sm bg-accent-primary px-6 py-3 text-sm font-medium text-text-primary transition-colors hover:bg-accent-hover"
                href={IMPLEMENTED_PUBLIC_ROUTES.work}
              >
                Explore My Work
              </Link>
              <Link
                className="inline-flex min-h-11 items-center justify-center rounded-sm border border-border-default bg-bg-surface px-6 py-3 text-sm font-medium text-text-primary transition-colors hover:border-border-strong hover:bg-bg-elevated"
                href={IMPLEMENTED_PUBLIC_ROUTES.contact}
              >
                Get in Touch
              </Link>
              <Link
                className="inline-flex min-h-11 items-center px-3 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
                href={IMPLEMENTED_PUBLIC_ROUTES.resume}
              >
                View Résumé
              </Link>
            </div>
          </div>

          <div className="flex flex-col items-center lg:col-span-4 lg:items-end">
            <PolyhedralLatticeSvg />
            <Link
              className="mt-2 inline-flex min-h-11 items-center gap-2 text-xs font-medium text-text-tertiary transition-colors hover:text-accent-hover"
              href={buildLabExperimentPath("polyhedral-lattice")}
            >
              <span>Open interactive lattice study</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Selected Work */}
      <section aria-labelledby="selected-work-title" className="py-12 sm:py-16">
        <div className="editorial-container space-y-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-hover">
                Selected Work
              </p>
              <h2
                className="text-section-heading text-text-primary"
                id="selected-work-title"
              >
                Products, platforms & architectures
              </h2>
            </div>
            <Link
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent-hover transition-colors hover:text-text-primary"
              href={IMPLEMENTED_PUBLIC_ROUTES.work}
            >
              <span>View All Projects</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
            {featuredProjects.map((project, index) => (
              <Link
                key={project.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-sm border border-border-subtle bg-bg-surface transition-colors hover:border-border-strong focus-visible:outline-none"
                href={buildProjectDetailPath(project.slug)}
              >
                <div>
                  <ProjectPreviewArtwork priority={index < 2} project={project} />
                  <div className="space-y-2.5 p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-accent-hover">
                        {project.category}
                      </span>
                      <span className="text-text-tertiary">{project.statusLabel}</span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-text-primary sm:text-[26px]">
                      {project.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
                      {project.tagline}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle px-5 py-3.5 sm:px-6">
                  <ul className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 3).map((tech) => (
                      <li
                        key={tech}
                        className="rounded-sm bg-bg-base px-2 py-0.5 text-[11px] text-text-tertiary"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-text-primary transition-colors group-hover:text-accent-hover">
                    <span>Case study</span>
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
        </div>
      </section>

      {/* 3. Perspective / Brief About Preview */}
      <section aria-labelledby="about-preview-title" className="bg-bg-surface/30 py-12 sm:py-16">
        <div className="editorial-container grid items-start gap-8 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-hover">
              About & Direction
            </p>
            <h2
              className="text-section-heading text-text-primary"
              id="about-preview-title"
            >
              Systems rigor with editorial clarity
            </h2>
          </div>

          <div className="space-y-5 lg:col-span-8">
            <p className="max-w-[64ch] text-base leading-relaxed text-text-secondary sm:text-lg">
              {AUTHOR_PROFILE.storyParagraphs[0]}
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <Link
                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent-hover transition-colors hover:text-text-primary"
                href={IMPLEMENTED_PUBLIC_ROUTES.about}
              >
                <span>More About Me</span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
                href={IMPLEMENTED_PUBLIC_ROUTES.now}
              >
                <span>What I&apos;m Building Now</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Selected Journal & Lab Highlights */}
      <section aria-labelledby="journal-lab-title" className="py-12 sm:py-16">
        <div className="editorial-container grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-hover">
                  Digital Journal
                </p>
                <h2
                  className="mt-1 font-display text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl"
                  id="journal-lab-title"
                >
                  Recent technical essays
                </h2>
              </div>
              <Link
                className="inline-flex min-h-11 items-center text-sm font-medium text-accent-hover hover:text-text-primary"
                href={IMPLEMENTED_PUBLIC_ROUTES.blog}
              >
                Read the Journal →
              </Link>
            </div>

            <div className="divide-y divide-border-subtle border-y border-border-subtle">
              {latestArticles.map((article) => (
                <article key={article.slug} className="py-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-text-tertiary">
                    <span className="font-medium text-accent-hover">{article.topic}</span>
                    <span aria-hidden="true">·</span>
                    <span>{estimateReadingMinutes(article)} min read</span>
                  </div>
                  <h3 className="mt-1 font-display text-lg font-semibold text-text-primary sm:text-xl">
                    <Link
                      className="transition-colors hover:text-accent-hover"
                      href={buildJournalArticlePath(article.slug)}
                    >
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-1.5 max-w-[64ch] text-sm leading-relaxed text-text-secondary">
                    {article.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="space-y-5 lg:col-span-5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-hover">
                  Developer Lab
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
                  Interactive studies
                </h2>
              </div>
              <Link
                className="inline-flex min-h-11 items-center text-sm font-medium text-accent-hover hover:text-text-primary"
                href={IMPLEMENTED_PUBLIC_ROUTES.lab}
              >
                Explore the Lab →
              </Link>
            </div>

            <div className="divide-y divide-border-subtle border-y border-border-subtle">
              {featuredExperiments.map((experiment) => (
                <Link
                  key={experiment.slug}
                  className="group block py-4 transition-colors"
                  href={buildLabExperimentPath(experiment.slug)}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-emerald-400">
                      {experiment.status}
                    </span>
                    <span className="text-text-tertiary transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent-hover">
                      Open study →
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-lg font-semibold text-text-primary group-hover:text-accent-hover">
                    {experiment.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                    {experiment.tagline}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Contact Invitation */}
      <section aria-labelledby="contact-cta-title" className="bg-bg-surface/30 py-12 sm:py-16">
        <div className="editorial-container flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-hover">
              Get in Touch
            </p>
            <h2
              className="font-display text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl"
              id="contact-cta-title"
            >
              {AUTHOR_PROFILE.contactGuidance.availabilityTitle}
            </h2>
            <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
              {AUTHOR_PROFILE.contactGuidance.availabilitySummary}
            </p>
          </div>
          <Link
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-sm bg-accent-primary px-6 py-3 text-sm font-medium text-text-primary transition-colors hover:bg-accent-hover"
            href={IMPLEMENTED_PUBLIC_ROUTES.contact}
          >
            Start a conversation →
          </Link>
        </div>
      </section>
    </div>
  );
}
