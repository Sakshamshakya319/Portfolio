import type { Metadata } from "next";
import Link from "next/link";
import { Download, ExternalLink, FileText } from "lucide-react";
import { PrintResumeButton } from "@/components/shared/print-resume-button";
import { IMPLEMENTED_PUBLIC_ROUTES } from "@/constants/routes";
import { buildProjectDetailPath } from "@/lib/routes/paths";
import { getCmsSiteProfile } from "@/server/cms/profile";
import { getPublishedResume, getResumeProfessionalData } from "@/server/cms/resume";
import { listPublishedPublicProjects } from "@/server/cms/projects";
import { createNeonSqlClient } from "@/server/db/neon";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Saksham Shakya — Résumé & Professional Profile",
  description:
    "Professional profile, selected work and current résumé for Saksham Shakya.",
  alternates: { canonical: "https://sakshamshakya.in/resume" },
};

function formatDate(value: string | null): string {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.valueOf())) return "";
  return new Intl.DateTimeFormat("en", { month: "long", year: "numeric" }).format(date);
}

function formatSize(bytes: number): string {
  return `${(bytes / (1024 * 1024)).toFixed(bytes >= 1024 * 1024 ? 1 : 2)} MB PDF`;
}

export default async function ResumePage() {
  const sql = createNeonSqlClient();
  const [profile, professional, resume, allProjects] = await Promise.all([
    getCmsSiteProfile(sql),
    getResumeProfessionalData(sql),
    getPublishedResume(sql),
    listPublishedPublicProjects(),
  ]);
  const selectedSlugs = new Set(professional.selectedProjectSlugs);
  const projects = selectedSlugs.size
    ? allProjects.filter((project) => selectedSlugs.has(project.slug))
    : allProjects;
  const education = professional.education.filter((item) => item.visible && (item.institution || item.qualification));
  const experience = professional.experience.filter((item) => item.visible && (item.organization || item.role));
  const skillGroups = professional.skillGroups.filter((group) => group.visible && group.category && group.skills.length);
  const achievements = professional.achievements.filter((item) => item.visible && item.title);
  const links = professional.links.filter((item) => item.visible && item.label && item.url);

  return (
    <div className="py-10 sm:py-14">
      <div className="editorial-container space-y-8">
        <div className="no-print flex flex-wrap items-center justify-between gap-4">
          <Link className="inline-flex min-h-11 items-center text-sm font-medium text-text-secondary hover:text-text-primary" href={IMPLEMENTED_PUBLIC_ROUTES.about}>
            ← Back to About
          </Link>
          <PrintResumeButton />
        </div>

        <article className="print-document mx-auto max-w-[920px] space-y-10 rounded-sm border border-border-subtle bg-bg-surface p-6 sm:p-10">
          <header className="space-y-5 border-b border-border-subtle pb-8">
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div className="min-w-0 space-y-3">
                <p className="text-sm font-medium text-accent-primary">{profile.brandName}</p>
                <h1 className="font-display text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl">
                  {profile.fullName}
                </h1>
                {profile.roleTitle ? <p className="text-lg font-medium text-text-secondary">{profile.roleTitle}</p> : null}
                {profile.tagline ? <p className="max-w-[65ch] text-sm leading-relaxed text-text-secondary">{profile.tagline}</p> : null}
                {profile.availabilityLabel ? <p className="text-sm text-text-tertiary">{profile.availabilityLabel}</p> : null}
              </div>
              {resume ? (
                <div className="no-print w-full max-w-sm border border-border-default bg-bg-elevated p-5 sm:w-auto">
                  <div className="flex items-start gap-3">
                    <FileText aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-accent-primary" />
                    <div className="min-w-0 flex-1">
                      <h2 className="font-semibold text-text-primary">{resume.title}</h2>
                      <p className="mt-1 text-xs text-text-tertiary">{formatSize(resume.sizeBytes)} · Updated {formatDate(resume.publishedAt)}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a className="inline-flex min-h-10 items-center gap-2 rounded-sm bg-accent-primary px-4 text-sm font-medium text-text-on-accent hover:bg-accent-hover" href="/api/resume/download">
                      <Download aria-hidden="true" className="h-4 w-4" /> Download résumé
                    </a>
                    <a className="inline-flex min-h-10 items-center rounded-sm border border-border-default px-4 text-sm font-medium text-text-primary hover:bg-bg-sunken" href="/api/resume/preview" rel="noreferrer" target="_blank">View PDF</a>
                  </div>
                </div>
              ) : null}
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-text-secondary">
              {profile.contactEmail ? <a className="underline decoration-border-default underline-offset-4 hover:text-accent-primary" href={`mailto:${profile.contactEmail}`}>{profile.contactEmail}</a> : null}
              {links.map((item) => <a className="inline-flex items-center gap-1 underline decoration-border-default underline-offset-4 hover:text-accent-primary" href={item.url} key={item.id} rel={item.url.startsWith("http") ? "noreferrer" : undefined} target={item.url.startsWith("http") ? "_blank" : undefined}>{item.label}<ExternalLink aria-hidden="true" className="h-3.5 w-3.5" /></a>)}
            </div>
          </header>

          {profile.bio ? <section className="space-y-3"><h2 className="resume-section-heading">Professional profile</h2><p className="max-w-[72ch] text-sm leading-7 text-text-secondary">{profile.bio}</p></section> : null}
          {profile.nowSummary ? <section className="space-y-3"><h2 className="resume-section-heading">Current interests</h2><p className="max-w-[72ch] text-sm leading-7 text-text-secondary">{profile.nowSummary}</p></section> : null}

          {experience.length ? <section className="space-y-5 border-t border-border-subtle pt-7"><h2 className="resume-section-heading">Experience</h2><div className="space-y-6">{experience.map((item) => <div className="grid gap-1 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-6" key={item.id}><div><h3 className="font-semibold text-text-primary">{item.role || item.organization}</h3>{item.organization && item.role ? <p className="text-sm text-text-secondary">{item.organization}</p> : null}{item.summary ? <p className="mt-2 max-w-[70ch] text-sm leading-6 text-text-secondary">{item.summary}</p> : null}</div><p className="text-sm text-text-tertiary">{[item.startDate, item.endDate || "Present"].filter(Boolean).join(" — ")}</p></div>)}</div></section> : null}

          {education.length ? <section className="space-y-5 border-t border-border-subtle pt-7"><h2 className="resume-section-heading">Education</h2><div className="space-y-5">{education.map((item) => <div className="grid gap-1 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-6" key={item.id}><div><h3 className="font-semibold text-text-primary">{item.qualification || item.institution}</h3>{item.institution && item.qualification ? <p className="text-sm text-text-secondary">{item.institution}</p> : null}{item.field ? <p className="text-sm text-text-secondary">{item.field}</p> : null}{item.detail ? <p className="mt-1 text-sm text-text-tertiary">{item.detail}</p> : null}</div><p className="text-sm text-text-tertiary">{[item.startDate, item.endDate].filter(Boolean).join(" — ")}</p></div>)}</div></section> : null}

          {skillGroups.length ? <section className="space-y-5 border-t border-border-subtle pt-7"><h2 className="resume-section-heading">Technical skills</h2><dl className="space-y-3">{skillGroups.map((group) => <div className="grid gap-1 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-4" key={group.id}><dt className="text-sm font-medium text-text-primary">{group.category}</dt><dd className="text-sm leading-6 text-text-secondary">{group.skills.join(" · ")}</dd></div>)}</dl></section> : null}

          {projects.length ? <section className="space-y-5 border-t border-border-subtle pt-7"><h2 className="resume-section-heading">Selected projects</h2><div className="space-y-5">{projects.map((project) => <div className="space-y-1" key={project.slug}><h3 className="font-semibold text-text-primary"><Link className="hover:text-accent-primary" href={buildProjectDetailPath(project.slug)}>{project.title}</Link></h3>{project.role ? <p className="text-sm text-text-tertiary">{project.role}</p> : null}<p className="max-w-[72ch] text-sm leading-6 text-text-secondary">{project.summary}</p>{project.stack.length ? <p className="text-xs text-text-tertiary">{project.stack.join(" · ")}</p> : null}</div>)}</div></section> : null}

          {achievements.length ? <section className="space-y-5 border-t border-border-subtle pt-7"><h2 className="resume-section-heading">Certifications & achievements</h2><ul className="space-y-4">{achievements.map((item) => <li key={item.id}><p className="font-medium text-text-primary">{item.title}</p><p className="text-sm text-text-secondary">{[item.issuer, item.date].filter(Boolean).join(" · ")}</p>{item.detail ? <p className="mt-1 text-sm text-text-tertiary">{item.detail}</p> : null}{item.url ? <a className="mt-1 inline-block text-sm text-accent-primary underline underline-offset-4" href={item.url} rel="noreferrer" target="_blank">View credential</a> : null}</li>)}</ul></section> : null}
          <footer className="border-t border-border-subtle pt-5 text-xs text-text-tertiary">{profile.fullName} · {profile.brandName}</footer>
        </article>
      </div>
    </div>
  );
}
