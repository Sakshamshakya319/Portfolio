import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { IMPLEMENTED_PUBLIC_ROUTES } from "@/constants/routes";
import { AUTHOR_PROFILE } from "@/features/identity/data/profile";
import { getAllExperiments } from "@/features/lab/data/experiments";
import { ProjectPreviewArtwork } from "@/features/projects/components/project-preview-artwork";
import { getFeaturedProjects } from "@/features/projects/data/projects";
import {
  buildJournalArticlePath,
  buildLabExperimentPath,
  buildProjectDetailPath,
} from "@/lib/routes/paths";
import { listPublishedPublicArticles } from "@/server/cms/articles";
import { EditorialHeroReveal, EditorialMotionSurface } from "./editorial-hero-reveal";
import { PolyhedralLatticeHero } from "./polyhedral-lattice-hero";

/**
 * Curated Canvas editorial homepage pairing fluid expressive typography,
 * interactive 3D Polyhedral Lattice sculpture, asymmetric Selected Work spreads,
 * and streamlined routes into About, Journal, Lab, and Contact.
 */
export async function HomepageChapters() {
  const featuredProjects = getFeaturedProjects();
  const [spotlightProject, ...curatedProjects] = featuredProjects;
  const latestArticles = (await listPublishedPublicArticles()).slice(0, 2);
  const featuredExperiments = getAllExperiments().slice(0, 2);

  return (
    <div className="divide-y divide-border-subtle">
      {/* 1. Asymmetric Editorial Hero & 3D Signature Sculpture */}
      <section
        aria-labelledby="identity-hero-title"
        className="relative overflow-x-clip py-10 sm:py-14 lg:py-16"
      >
        <div
          aria-hidden="true"
          className="archive-grid-surface pointer-events-none absolute inset-0"
        />
        <EditorialHeroReveal>
          <div className="editorial-container relative grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="min-w-0 space-y-5 sm:space-y-6 lg:col-span-7">
              <p className="hero-reveal-item inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-[0.14em] text-accent-primary uppercase">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-accent-graphic"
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
                className="hero-reveal-item text-hero-display text-text-primary"
                id="identity-hero-title"
              >
                {AUTHOR_PROFILE.fullName}
              </h1>

              <p className="hero-reveal-item text-editorial-lead max-w-2xl text-text-secondary">
                Building experiences at the intersection of{" "}
                <span className="italic text-text-primary">engineering</span> and{" "}
                <span className="italic text-accent-primary">creativity</span>.
              </p>

              <p className="hero-reveal-item max-w-[58ch] text-base leading-relaxed text-text-tertiary sm:text-[17px]">
                {AUTHOR_PROFILE.introStatement}
              </p>

              <div className="hero-reveal-item flex flex-wrap items-center gap-3 pt-2">
                <Link
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-accent-primary px-6 py-3 text-sm font-medium text-text-on-accent transition-colors hover:bg-accent-hover"
                  href={IMPLEMENTED_PUBLIC_ROUTES.work}
                >
                  <span>Explore My Work</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                </Link>
                <Link
                  className="inline-flex min-h-11 items-center justify-center rounded-sm border border-border-default bg-bg-surface px-6 py-3 text-sm font-medium text-text-primary transition-colors hover:border-border-strong hover:bg-bg-elevated"
                  href={IMPLEMENTED_PUBLIC_ROUTES.contact}
                >
                  Get in Touch
                </Link>
                <Link
                  className="inline-flex min-h-11 items-center gap-1 px-3 text-sm font-medium text-text-secondary transition-colors hover:text-accent-primary"
                  href={IMPLEMENTED_PUBLIC_ROUTES.resume}
                >
                  <span>View Résumé</span>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </div>
            </div>

            <div className="flex min-w-0 flex-col items-center lg:col-span-5 lg:items-end">
              <PolyhedralLatticeHero />
              <Link
                className="group mt-1 inline-flex min-h-11 items-center gap-1.5 font-mono text-xs text-text-tertiary transition-colors hover:text-accent-primary"
                href={buildLabExperimentPath("polyhedral-lattice")}
              >
                <span>Open interactive lattice study</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.75}
                />
              </Link>
            </div>
          </div>
        </EditorialHeroReveal>
      </section>

      {/* 2. Asymmetric Selected Work Showcase */}
      <section aria-labelledby="selected-work-title" className="py-14 sm:py-20">
        <div className="editorial-container space-y-12">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-primary">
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
              className="group inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent-primary transition-colors hover:text-accent-hover"
              href={IMPLEMENTED_PUBLIC_ROUTES.work}
            >
              <span>View All Projects</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.75}
              />
            </Link>
          </div>

          {spotlightProject ? (
            <Link
              className="group grid min-w-0 items-center gap-8 border-b border-border-subtle pb-12 focus-visible:outline-none lg:grid-cols-12 lg:gap-10"
              href={buildProjectDetailPath(spotlightProject.slug)}
            >
              <EditorialMotionSurface className="min-w-0 lg:col-span-7">
                <ProjectPreviewArtwork priority project={spotlightProject} />
              </EditorialMotionSurface>

              <div className="min-w-0 space-y-4 lg:col-span-5">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="font-semibold text-accent-primary">01</span>
                  <span aria-hidden="true" className="text-text-muted">
                    ·
                  </span>
                  <span className="font-medium text-accent-primary">
                    {spotlightProject.category}
                  </span>
                  <span aria-hidden="true" className="text-text-muted">
                    ·
                  </span>
                  <span className="text-text-tertiary">{spotlightProject.statusLabel}</span>
                </div>

                <h3 className="font-display text-3xl font-semibold tracking-tight text-text-primary transition-colors group-hover:text-accent-primary sm:text-4xl">
                  {spotlightProject.title}
                </h3>

                <p className="text-base leading-relaxed text-text-secondary">
                  {spotlightProject.tagline}
                </p>

                <ul className="space-y-1.5 border-l-2 border-accent-graphic/45 pl-4 text-sm text-text-tertiary">
                  {spotlightProject.highlights.slice(0, 2).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <span className="font-mono text-[11px] text-text-tertiary">
                    {spotlightProject.stack.slice(0, 3).join(" · ")}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-primary transition-colors group-hover:text-accent-hover">
                    <span>Explore Case Study</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={1.75}
                    />
                  </span>
                </div>
              </div>
            </Link>
          ) : null}

          <div className="grid gap-x-8 gap-y-12 md:grid-cols-3">
            {curatedProjects.map((project, index) => (
              <Link
                key={project.slug}
                className="group flex min-w-0 flex-col justify-between space-y-4 focus-visible:outline-none"
                href={buildProjectDetailPath(project.slug)}
              >
                <div className="min-w-0 space-y-4">
                  <EditorialMotionSurface>
                    <ProjectPreviewArtwork priority={index === 0} project={project} />
                  </EditorialMotionSurface>

                  <div className="min-w-0 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-medium text-accent-primary">
                        0{index + 2} · {project.category}
                      </span>
                      <span className="text-text-tertiary">{project.statusLabel}</span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-text-primary transition-colors group-hover:text-accent-primary">
                      {project.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-text-secondary">
                      {project.tagline}
                    </p>
                  </div>
                </div>

                <div className="flex min-w-0 items-center justify-between gap-3 border-t border-border-subtle pt-3.5">
                  <span className="min-w-0 truncate font-mono text-[11px] text-text-tertiary">
                    {project.stack.slice(0, 3).join(" · ")}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-accent-primary transition-colors group-hover:text-accent-hover">
                    <span>Case study</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={1.75}
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Perspective / Brief About Preview */}
      <section aria-labelledby="about-preview-title" className="bg-bg-sunken/55 py-14 sm:py-18">
        <div className="editorial-container grid items-start gap-8 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-primary">
              About & Direction
            </p>
            <h2
              className="text-section-heading text-text-primary"
              id="about-preview-title"
            >
              Systems rigor with editorial clarity
            </h2>
          </div>

          <div className="space-y-6 lg:col-span-8">
            <p className="font-serif max-w-[54ch] text-xl leading-relaxed text-text-primary sm:text-2xl">
              “Always Building is treating software not as a static brochure, but as a disciplined studio where architecture and tactile craft evolve together.”
            </p>
            <p className="max-w-[64ch] text-base leading-relaxed text-text-secondary">
              {AUTHOR_PROFILE.storyParagraphs[0]}
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <Link
                className="group inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent-primary transition-colors hover:text-accent-hover"
                href={IMPLEMENTED_PUBLIC_ROUTES.about}
              >
                <span>More About Me</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.75}
                />
              </Link>
              <Link
                className="group inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
                href={IMPLEMENTED_PUBLIC_ROUTES.now}
              >
                <span>What I&apos;m Building Now</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.75}
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Selected Journal & Lab Highlights */}
      <section aria-labelledby="journal-lab-title" className="py-14 sm:py-20">
        <div className="editorial-container grid gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-primary">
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
                className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-accent-primary hover:text-accent-hover"
                href={IMPLEMENTED_PUBLIC_ROUTES.blog}
              >
                <span>Read the Journal</span>
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
            </div>

            <div className="divide-y divide-border-subtle border-y border-border-subtle">
              {latestArticles.map((article) => (
                <article key={article.slug} className="py-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-text-tertiary">
                    <span className="font-medium text-accent-primary">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readingMinutes} min read</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-text-primary">
                    <Link
                      className="transition-colors hover:text-accent-primary"
                      href={buildJournalArticlePath(article.slug)}
                    >
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-1.5 max-w-[64ch] text-sm leading-relaxed text-text-secondary">
                    {article.excerpt || article.subtitle}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="space-y-5 lg:col-span-5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-primary">
                  Developer Lab
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
                  Interactive studies
                </h2>
              </div>
              <Link
                className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-accent-primary hover:text-accent-hover"
                href={IMPLEMENTED_PUBLIC_ROUTES.lab}
              >
                <span>Explore the Lab</span>
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
            </div>

            <div className="divide-y divide-border-subtle border-y border-border-subtle">
              {featuredExperiments.map((experiment) => (
                <Link
                  key={experiment.slug}
                  className="group block py-5 transition-colors"
                  href={buildLabExperimentPath(experiment.slug)}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-sm border border-status-success-border bg-status-success-bg px-2 py-0.5 font-medium text-status-success">
                      {experiment.status}
                    </span>
                    <span className="inline-flex items-center gap-1 text-text-tertiary transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent-primary">
                      <span>Open study</span>
                      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold text-text-primary transition-colors group-hover:text-accent-primary">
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
      <section aria-labelledby="contact-cta-title" className="bg-bg-sunken/55 py-14 sm:py-18">
        <div className="editorial-container flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-primary">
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
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-sm bg-accent-primary px-6 py-3 text-sm font-medium text-text-on-accent transition-colors hover:bg-accent-hover"
            href={IMPLEMENTED_PUBLIC_ROUTES.contact}
          >
            <span>Start a conversation</span>
            <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        </div>
      </section>
    </div>
  );
}
