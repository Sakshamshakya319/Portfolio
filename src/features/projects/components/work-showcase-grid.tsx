"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { EditorialMotionSurface } from "@/features/identity/components/editorial-hero-reveal";
import { ProjectPreviewArtwork } from "@/features/projects/components/project-preview-artwork";
import {
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectRecord,
} from "@/features/projects/data/projects";
import { buildProjectDetailPath } from "@/lib/routes/paths";

/**
 * Interactive category filter and editorial asymmetric project showcase for /work.
 */
export function WorkShowcaseGrid({
  projects,
}: Readonly<{
  projects: readonly ProjectRecord[];
}>) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");

  const visibleProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  const [leadProject, ...secondaryProjects] = visibleProjects;

  return (
    <div className="space-y-12">
      <div
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2"
        role="group"
      >
        {PROJECT_CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category;

          return (
            <button
              key={category}
              aria-pressed={isSelected}
              className={`min-h-11 rounded-sm border px-4 py-2 text-sm font-medium transition-colors ${
                isSelected
                  ? "border-accent-primary bg-accent-primary text-text-on-accent"
                  : "border-border-default bg-bg-surface text-text-secondary hover:border-border-strong hover:text-text-primary"
              }`}
              onClick={() => setSelectedCategory(category)}
              type="button"
            >
              {category}
            </button>
          );
        })}
      </div>

      {leadProject ? (
        <Link
          className="group grid min-w-0 items-center gap-8 border-b border-border-subtle pb-12 focus-visible:outline-none lg:grid-cols-12 lg:gap-10"
          href={buildProjectDetailPath(leadProject.slug)}
        >
          <EditorialMotionSurface className="min-w-0 lg:col-span-7">
            <ProjectPreviewArtwork priority project={leadProject} />
          </EditorialMotionSurface>

          <div className="min-w-0 space-y-4 lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="font-semibold text-accent-primary">01</span>
              <span aria-hidden="true" className="text-text-muted">
                ·
              </span>
              <span className="font-medium text-accent-primary">{leadProject.role}</span>
              <span aria-hidden="true" className="text-text-muted">
                ·
              </span>
              <span className="text-text-tertiary">{leadProject.statusLabel}</span>
            </div>

            <h2 className="font-display text-3xl font-semibold tracking-tight text-text-primary transition-colors group-hover:text-accent-primary sm:text-4xl">
              {leadProject.title}
            </h2>

            <p className="max-w-[54ch] text-base leading-relaxed text-text-secondary">
              {leadProject.summary}
            </p>

            <ul className="flex flex-wrap gap-2 pt-1">
              {leadProject.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-sm border border-border-subtle bg-bg-surface px-2.5 py-1 text-xs text-text-tertiary"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <span className="inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-accent-primary transition-colors group-hover:text-accent-hover">
              <span>View Case Study</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.75}
              />
            </span>
          </div>
        </Link>
      ) : null}

      {secondaryProjects.length > 0 ? (
        <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {secondaryProjects.map((project, index) => (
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
                  <h2 className="font-display text-2xl font-semibold tracking-tight text-text-primary transition-colors group-hover:text-accent-primary">
                    {project.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-text-secondary">
                    {project.summary}
                  </p>
                </div>
              </div>

              <div className="flex min-w-0 items-center justify-between gap-3 border-t border-border-subtle pt-3.5">
                <span className="min-w-0 truncate font-mono text-[11px] text-text-tertiary">
                  {project.stack.slice(0, 3).join(" · ")}
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-accent-primary transition-colors group-hover:text-accent-hover">
                  <span>Study</span>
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
      ) : null}
    </div>
  );
}
