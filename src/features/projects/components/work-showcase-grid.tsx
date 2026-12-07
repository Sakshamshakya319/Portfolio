"use client";

import Link from "next/link";
import { useState } from "react";
import { ProjectPreviewArtwork } from "@/features/projects/components/project-preview-artwork";
import {
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectRecord,
} from "@/features/projects/data/projects";
import { buildProjectDetailPath } from "@/lib/routes/paths";

/**
 * Interactive category filter and proportionate two-column project grid for /work.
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

  return (
    <div className="space-y-8">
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
                  ? "border-accent-primary bg-accent-muted text-text-primary"
                  : "border-border-subtle bg-bg-surface text-text-secondary hover:border-border-default hover:text-text-primary"
              }`}
              onClick={() => setSelectedCategory(category)}
              type="button"
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
        {visibleProjects.map((project, index) => (
          <Link
            key={project.slug}
            className="group flex flex-col justify-between overflow-hidden rounded-sm border border-border-subtle bg-bg-surface transition-colors hover:border-border-strong focus-visible:outline-none"
            href={buildProjectDetailPath(project.slug)}
          >
            <div>
              <ProjectPreviewArtwork priority={index < 2} project={project} />
              <div className="space-y-3 p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-accent-hover">{project.role}</span>
                  <span className="text-text-tertiary">{project.statusLabel}</span>
                </div>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-text-primary sm:text-[28px]">
                  {project.title}
                </h2>
                <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
                  {project.summary}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle px-6 py-4">
              <ul className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-sm bg-bg-base px-2 py-0.5 text-[11px] text-text-tertiary"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-accent-hover transition-colors group-hover:text-text-primary">
                <span>View Case Study</span>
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
  );
}
