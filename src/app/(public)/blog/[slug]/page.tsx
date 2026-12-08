import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IMPLEMENTED_PUBLIC_ROUTES } from "@/constants/routes";
import { ArticleContentRenderer } from "@/features/journal/components/article-content-renderer";
import { extractArticleHeadings } from "@/lib/cms/document";
import { buildPublicMediaUrl } from "@/lib/cms/slug";
import { getPublishedPublicArticleBySlug } from "@/server/cms/articles";

export const dynamic = "force-dynamic";

type Props = Readonly<{
  params: Promise<{ slug: string }>;
}>;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublishedPublicArticleBySlug(slug);

  if (!article) {
    return { title: "Essay Not Found" };
  }

  const ogKey = article.ogImageKey || article.coverMediaKey;
  const ogImages = ogKey ? [{ url: buildPublicMediaUrl(ogKey) }] : undefined;

  return {
    title: article.seoTitle || article.title,
    description: article.seoDescription || article.excerpt || article.subtitle,
    alternates: article.canonicalUrl ? { canonical: article.canonicalUrl } : undefined,
    openGraph: {
      title: article.seoTitle || article.title,
      description: article.seoDescription || article.excerpt || article.subtitle,
      type: "article",
      images: ogImages,
    },
  };
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getPublishedPublicArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const headings = extractArticleHeadings(article.contentJson);
  const coverUrl = article.coverMediaKey
    ? buildPublicMediaUrl(article.coverMediaKey)
    : null;
  const publishedDate = article.publishedAt
    ? new Date(article.publishedAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Published Essay";

  return (
    <article className="divide-y divide-border-subtle">
      <section className="relative py-12 sm:py-16">
        <div
          aria-hidden="true"
          className="archive-grid-surface pointer-events-none absolute inset-0"
        />
        <div className="editorial-container relative space-y-5">
          <Link
            className="inline-flex min-h-11 items-center text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
            href={IMPLEMENTED_PUBLIC_ROUTES.blog}
          >
            ← All Journal Essays
          </Link>

          <div className="flex flex-wrap items-center gap-2 text-xs text-text-tertiary">
            <span className="font-semibold uppercase tracking-wider text-accent-primary">
              {article.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readingMinutes} min read</span>
            <span aria-hidden="true">·</span>
            <span>{article.authorName}</span>
          </div>

          <h1 className="text-section-heading max-w-4xl text-text-primary sm:text-5xl">
            {article.title}
          </h1>

          {article.subtitle ? (
            <p className="text-editorial-lead max-w-3xl text-text-secondary">
              {article.subtitle}
            </p>
          ) : null}

          {coverUrl ? (
            <div className="mt-6 max-w-4xl overflow-hidden rounded-sm border border-border-subtle bg-bg-sunken">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt={article.coverMediaAlt || article.title}
                className="max-h-[480px] w-full object-cover"
                src={coverUrl}
              />
            </div>
          ) : null}
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="editorial-container grid gap-12 lg:grid-cols-12">
          {headings.length > 0 ? (
            <nav aria-label="Article table of contents" className="lg:col-span-4">
              <div className="sticky top-24 space-y-3 rounded-sm border border-border-subtle bg-bg-surface p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text-tertiary">
                  Contents
                </p>
                <ul className="space-y-1 text-sm">
                  {headings.map((heading) => (
                    <li
                      className={
                        heading.level === 3
                          ? "pl-3"
                          : heading.level === 4
                            ? "pl-6"
                            : ""
                      }
                      key={heading.id}
                    >
                      <a
                        className="inline-flex min-h-10 items-center text-text-secondary transition-colors hover:text-accent-primary"
                        href={`#${heading.id}`}
                      >
                        {heading.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
          ) : null}

          <div
            className={`space-y-8 ${
              headings.length > 0 ? "lg:col-span-8" : "lg:col-span-9"
            }`}
          >
            <ArticleContentRenderer doc={article.contentJson} />

            {article.tags.length > 0 ? (
              <div className="flex flex-wrap items-center gap-2 border-t border-border-subtle pt-6">
                {article.tags.map((tag) => (
                  <span
                    className="rounded-sm border border-border-subtle bg-bg-surface px-2.5 py-1 font-mono text-xs text-text-tertiary"
                    key={tag}
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </article>
  );
}
