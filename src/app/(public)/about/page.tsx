import type { Metadata } from "next";
import Link from "next/link";
import { IMPLEMENTED_PUBLIC_ROUTES } from "@/constants/routes";
import { AUTHOR_PROFILE } from "@/features/identity/data/profile";
import { getCmsSiteProfile } from "@/server/cms/profile";
import { getResumeProfessionalData } from "@/server/cms/resume";
import { createNeonSqlClient } from "@/server/db/neon";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, engineering principles, and technical capabilities of Saksham Shakya — Always Building.",
};

export default async function AboutPage() {
  const sql = createNeonSqlClient();
  const [profile, professional] = await Promise.all([
    getCmsSiteProfile(sql),
    getResumeProfessionalData(sql),
  ]);
  const skillGroups = professional.skillGroups.filter((group) => group.visible && group.category && group.skills.length);
  return (
    <div className="divide-y divide-border-subtle">
      <section className="relative py-14 sm:py-20">
        <div
          aria-hidden="true"
          className="archive-grid-surface pointer-events-none absolute inset-0"
        />
        <div className="editorial-container relative space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-primary">
            About
          </p>
          <h1 className="text-section-heading max-w-4xl text-text-primary sm:text-5xl">
            {profile.roleTitle || "Engineering with clarity, durability, and human intention."}
          </h1>
          <div className="max-w-[66ch] space-y-5 text-base leading-relaxed text-text-secondary sm:text-[17px]">
            {profile.tagline ? <p>{profile.tagline}</p> : null}
            {profile.bio ? <p>{profile.bio}</p> : null}
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              className="inline-flex min-h-11 items-center justify-center rounded-sm bg-accent-primary px-5 py-2.5 text-sm font-medium text-text-on-accent transition-colors hover:bg-accent-hover"
              href={IMPLEMENTED_PUBLIC_ROUTES.work}
            >
              Explore My Work
            </Link>
            <Link
              className="inline-flex min-h-11 items-center justify-center rounded-sm border border-border-default bg-bg-surface px-5 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-border-strong hover:bg-bg-elevated"
              href={IMPLEMENTED_PUBLIC_ROUTES.resume}
            >
              View Résumé
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="principles-title" className="py-14 sm:py-18">
        <div className="editorial-container space-y-8">
          <div className="max-w-2xl space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-primary">
              Engineering Principles
            </p>
            <h2
              className="font-display text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl"
              id="principles-title"
            >
              How I approach software & interfaces
            </h2>
          </div>

          <div className="grid gap-8 border-t border-border-subtle pt-8 md:grid-cols-2">
            {AUTHOR_PROFILE.principles.map((principle) => (
              <div key={principle.title} className="space-y-2">
                <h3 className="font-display text-xl font-semibold text-text-primary">
                  {principle.title}
                </h3>
                <p className="max-w-[60ch] text-sm leading-relaxed text-text-secondary sm:text-base">
                  {principle.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {skillGroups.length ? <section aria-labelledby="capabilities-title" className="bg-bg-sunken/55 py-14 sm:py-18">
        <div className="editorial-container space-y-8">
          <div className="max-w-2xl space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-primary">
              Capabilities
            </p>
            <h2
              className="font-display text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl"
              id="capabilities-title"
            >
              Core focus areas across the stack
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {skillGroups.map((group) => (
              <div
                key={group.id}
                className="flex flex-col justify-between space-y-5 rounded-sm border border-border-subtle bg-bg-base p-6"
              >
                <div className="space-y-2">
                  <h3 className="font-display text-lg font-semibold text-text-primary">
                    {group.category}
                  </h3>
                </div>

                <ul className="space-y-2 border-t border-border-subtle pt-4 text-sm text-text-secondary">
                  {group.skills.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-accent-primary"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section> : null}
    </div>
  );
}
