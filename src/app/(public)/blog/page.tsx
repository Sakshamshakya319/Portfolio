import type { Metadata } from "next";
import Link from "next/link";
import {
  estimateReadingMinutes,
  getAllArticles,
} from "@/features/journal/data/articles";
import { buildJournalArticlePath } from "@/lib/routes/paths";

export const metadata: Metadata = {
  title: "Digital Journal",
  description:
    "Engineering essays on Next.js boundaries, Cloudflare Workers architecture, SVG motion choreography, and OKLCH design systems.",
};

export default function BlogPage() {
  const articles = getAllArticles();

  return (
    <div className="divide-y divide-border-subtle">
      <section className="relative py-14 sm:py-18">
        <div
          aria-hidden="true"
          className="archive-grid-surface pointer-events-none absolute inset-0"
        />
        <div className="editorial-container relative space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-primary">
            Digital Journal
          </p>
          <h1 className="text-section-heading max-w-4xl text-text-primary sm:text-5xl">
            Writing on software craft, runtime discipline & interaction.
          </h1>
          <p className="max-w-[64ch] text-base leading-relaxed text-text-secondary sm:text-[17px]">
            Focused architectural notes written from hands-on implementation decisions across full-stack web systems.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="editorial-container divide-y divide-border-subtle">
          {articles.map((article) => (
            <article key={article.slug} className="grid gap-4 py-8 md:grid-cols-12 md:items-start">
              <div className="space-y-1 text-xs text-text-tertiary md:col-span-3">
                <p className="font-semibold uppercase tracking-wider text-accent-primary">
                  {article.topic}
                </p>
                <p>{article.publishedLabel}</p>
                <p>{estimateReadingMinutes(article)} min read</p>
              </div>

              <div className="space-y-3 md:col-span-9">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
                  <Link
                    className="transition-colors hover:text-accent-primary"
                    href={buildJournalArticlePath(article.slug)}
                  >
                    {article.title}
                  </Link>
                </h2>
                <p className="max-w-[64ch] text-base leading-relaxed text-text-secondary">
                  {article.summary}
                </p>
                <Link
                  className="inline-flex min-h-11 items-center text-sm font-medium text-accent-primary transition-colors hover:text-accent-hover"
                  href={buildJournalArticlePath(article.slug)}
                >
                  Read essay →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
