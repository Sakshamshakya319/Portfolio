import type { Metadata } from "next";
import Link from "next/link";
import { PrintResumeButton } from "@/components/shared/print-resume-button";
import { IMPLEMENTED_PUBLIC_ROUTES } from "@/constants/routes";
import { AUTHOR_PROFILE } from "@/features/identity/data/profile";
import { getAllProjects } from "@/features/projects/data/projects";
import { buildProjectDetailPath } from "@/lib/routes/paths";

export const metadata: Metadata = {
  title: "Résumé",
  description:
    "Printable engineering profile, capabilities, and selected project architectures for Saksham Shakya.",
};

export default function ResumePage() {
  const projects = getAllProjects();

  return (
    <div className="py-12 sm:py-16">
      <div className="editorial-container space-y-8">
        <div className="no-print flex flex-wrap items-center justify-between gap-4">
          <Link
            className="inline-flex min-h-11 items-center text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
            href={IMPLEMENTED_PUBLIC_ROUTES.about}
          >
            ← Back to About
          </Link>
          <PrintResumeButton />
        </div>

        <article className="print-document mx-auto max-w-[980px] space-y-10 rounded-sm border border-border-subtle bg-bg-surface p-6 sm:p-10">
          <header className="space-y-3 border-b border-border-subtle pb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-primary">
              {AUTHOR_PROFILE.brand}
            </p>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
              {AUTHOR_PROFILE.fullName}
            </h1>
            <p className="text-base font-medium text-text-secondary">
              Full-Stack Software Engineer & Creative Technologist
            </p>
            <p className="max-w-[64ch] text-sm leading-relaxed text-text-tertiary">
              {AUTHOR_PROFILE.introStatement}
            </p>
          </header>

          <section className="space-y-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-text-tertiary">
              Core Engineering Capabilities
            </h2>
            <div className="grid gap-6 sm:grid-cols-3">
              {AUTHOR_PROFILE.capabilities.map((group) => (
                <div key={group.area} className="space-y-2">
                  <h3 className="font-display text-base font-semibold text-text-primary">
                    {group.area}
                  </h3>
                  <ul className="space-y-1 text-sm text-text-secondary">
                    {group.items.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-5 border-t border-border-subtle pt-8">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-text-tertiary">
              Selected Projects & Architectures
            </h2>
            <div className="space-y-6">
              {projects.map((project) => (
                <div key={project.slug} className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-text-primary">
                      <Link
                        className="hover:text-accent-primary"
                        href={buildProjectDetailPath(project.slug)}
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <span className="text-xs text-text-tertiary">{project.role}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-text-secondary">
                    {project.summary}
                  </p>
                  <p className="text-xs text-text-tertiary">
                    Stack: {project.stack.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-3 border-t border-border-subtle pt-8">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-text-tertiary">
              Engineering Principles
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {AUTHOR_PROFILE.principles.map((principle) => (
                <li key={principle.title} className="text-sm text-text-secondary">
                  <strong className="font-medium text-text-primary">
                    {principle.title}:
                  </strong>{" "}
                  {principle.summary}
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </div>
  );
}
