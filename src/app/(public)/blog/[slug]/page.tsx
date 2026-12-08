import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IMPLEMENTED_PUBLIC_ROUTES } from "@/constants/routes";
import {
  estimateReadingMinutes,
  getAllArticles,
  getArticleBySlug,
} from "@/features/journal/data/articles";

type Props = Readonly<{
  params: Promise<{ slug: string }>;
}>;

export function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return { title: "Essay Not Found" };
  }

  return {
    title: article.title,
    description: article.summary,
  };
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const readMinutes = estimateReadingMinutes(article);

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
              {article.topic}
            </span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{readMinutes} min read</span>
          </div>

          <h1 className="text-section-heading max-w-4xl text-text-primary sm:text-5xl">
            {article.title}
          </h1>
          <p className="text-editorial-lead max-w-3xl text-text-secondary">
            {article.subtitle}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="editorial-container grid gap-12 lg:grid-cols-12">
          <nav aria-label="Article table of contents" className="lg:col-span-4">
            <div className="sticky top-24 space-y-3 rounded-sm border border-border-subtle bg-bg-surface p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text-tertiary">
                Contents
              </p>
              <ul className="space-y-1 text-sm">
                {article.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      className="inline-flex min-h-10 items-center text-text-secondary transition-colors hover:text-accent-primary"
                      href={`#${section.id}`}
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="space-y-10 lg:col-span-8">
            {article.sections.map((section) => (
              <section key={section.id} className="scroll-mt-24 space-y-4" id={section.id}>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
                  {section.heading}
                </h2>
                <div className="max-w-[66ch] space-y-4 text-base leading-relaxed text-text-secondary sm:text-[17px]">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {section.codeSnippet ? (
                  <div className="max-w-[66ch] overflow-hidden rounded-sm border border-border-subtle bg-bg-sunken">
                    <div className="border-b border-border-subtle px-4 py-2 font-mono text-xs text-text-tertiary">
                      {section.codeSnippet.label}
                    </div>
                    <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-text-primary">
                      <code>{section.codeSnippet.code}</code>
                    </pre>
                  </div>
                ) : null}
              </section>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
