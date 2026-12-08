import type { Metadata } from "next";
import Link from "next/link";
import { buildPublicMediaUrl } from "@/lib/cms/slug";
import { buildJournalArticlePath } from "@/lib/routes/paths";
import { listPublishedPublicArticles } from "@/server/cms/articles";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Digital Journal",
  description:
    "Engineering essays on Next.js boundaries, Cloudflare Workers architecture, SVG motion choreography, and OKLCH design systems.",
};

export default async function BlogPage() {
  const articles = await listPublishedPublicArticles();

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
            Writing on software craft, runtime discipline &amp; interaction.
          </h1>
          <p className="max-w-[64ch] text-base leading-relaxed text-text-secondary sm:text-[17px]">
            Focused architectural notes written from hands-on implementation decisions across
            full-stack web systems.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="editorial-container divide-y divide-border-subtle">
          {articles.map((article) => {
            const coverUrl = article.coverMediaKey
              ? buildPublicMediaUrl(article.coverMediaKey)
              : null;
            const dateLabel = article.publishedAt
              ? new Date(article.publishedAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })
              : "Engineering Essay";

            return (
              <article
                className="grid gap-5 py-8 md:grid-cols-12 md:items-start"
                key={article.slug}
              >
                <div className="space-y-1 text-xs text-text-tertiary md:col-span-3">
                  <p className="font-semibold uppercase tracking-wider text-accent-primary">
                    {article.category}
                  </p>
                  <p>{dateLabel}</p>
                  <p>{article.readingMinutes} min read</p>
                </div>

                <div className="space-y-3 md:col-span-9">
                  {coverUrl ? (
                    <Link
                      className="block overflow-hidden rounded-sm border border-border-subtle bg-bg-sunken"
                      href={buildJournalArticlePath(article.slug)}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        alt={article.coverMediaAlt || article.title}
                        className="aspect-[21/9] w-full object-cover transition-transform duration-300 hover:scale-[1.01]"
                        loading="lazy"
                        src={coverUrl}
                      />
                    </Link>
                  ) : null}

                  <h2 className="font-display text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
                    <Link
                      className="transition-colors hover:text-accent-primary"
                      href={buildJournalArticlePath(article.slug)}
                    >
                      {article.title}
                    </Link>
                  </h2>

                  <p className="max-w-[64ch] text-base leading-relaxed text-text-secondary">
                    {article.excerpt || article.subtitle}
                  </p>

                  <Link
                    className="inline-flex min-h-11 items-center text-sm font-medium text-accent-primary transition-colors hover:text-accent-hover"
                    href={buildJournalArticlePath(article.slug)}
                  >
                    Read essay →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
