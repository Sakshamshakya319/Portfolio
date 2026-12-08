import { ArrowLeft, Edit3, Eye } from "lucide-react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { IMPLEMENTED_ADMIN_ROUTES } from "@/constants/routes";
import { ContentStatusBadge } from "@/features/admin/components/content-status-badge";
import { ArticleContentRenderer } from "@/features/journal/components/article-content-renderer";
import { extractArticleHeadings } from "@/lib/cms/document";
import { buildPublicMediaUrl } from "@/lib/cms/slug";
import { getVerifiedAdminSession } from "@/server/auth/session";
import { getAdminArticleById } from "@/server/cms/articles";
import { createNeonSqlClient } from "@/server/db/neon";

export const dynamic = "force-dynamic";

export default async function AdminPreviewBlogArticlePage({
  params,
}: Readonly<{
  params: Promise<{ id: string }>;
}>) {
  const admin = await getVerifiedAdminSession();
  if (!admin) {
    redirect(IMPLEMENTED_ADMIN_ROUTES.login);
  }

  const { id } = await params;
  const sql = createNeonSqlClient();
  const article = await getAdminArticleById(sql, id);
  if (!article) {
    notFound();
  }

  const headings = extractArticleHeadings(article.contentJson);
  const coverUrl = article.coverMediaKey
    ? buildPublicMediaUrl(article.coverMediaKey)
    : null;

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#191917]">
      {/* Protected Private Preview Bar */}
      <div className="sticky top-14 z-20 border-b border-[#E3E1D9] bg-white px-4 py-2.5 sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-[#E2E5E0] bg-white px-3 text-xs font-medium text-[#171A17] hover:bg-[#F3F5F2]"
              href={`/admin/blog/${article.id}/edit`}
            >
              <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Back to Editor</span>
            </Link>
            <div className="flex items-center gap-2 text-xs text-[#545954]">
              <Eye aria-hidden="true" className="h-3.5 w-3.5 text-[#25372D]" />
              <span className="font-medium text-[#171A17]">Protected Preview</span>
              <ContentStatusBadge status={article.status} />
            </div>
          </div>

          <Link
            className="inline-flex min-h-9 items-center gap-1.5 rounded-md bg-[#25372D] px-3.5 text-xs font-medium text-white hover:bg-[#1B2921]"
            href={`/admin/blog/${article.id}/edit`}
          >
            <Edit3 aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Continue Editing</span>
          </Link>
        </div>
      </div>

      {/* Rendered Article matching Public Digital Journal Typography */}
      <article className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        <header className="space-y-4 border-b border-[#E3E1D9] pb-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#595851]">
            <span className="font-semibold uppercase tracking-wider text-[#B93813]">
              {article.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{article.authorName}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readingMinutes} min read</span>
          </div>

          <h1 className="font-display text-3xl font-semibold tracking-tight text-[#191917] sm:text-5xl">
            {article.title}
          </h1>

          {article.subtitle ? (
            <p className="font-serif text-xl leading-relaxed text-[#43433E] sm:text-2xl">
              {article.subtitle}
            </p>
          ) : null}

          {coverUrl ? (
            <div className="mt-6 overflow-hidden rounded-sm border border-[#E3E1D9] bg-[#EFECE4]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt={article.coverMediaAlt || article.title}
                className="max-h-[460px] w-full object-cover"
                src={coverUrl}
              />
            </div>
          ) : null}
        </header>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {headings.length > 0 ? (
            <nav aria-label="Article table of contents" className="lg:col-span-4">
              <div className="sticky top-28 space-y-2.5 rounded-sm border border-[#E3E1D9] bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#595851]">
                  Contents
                </p>
                <ul className="space-y-1 text-sm">
                  {headings.map((h) => (
                    <li className={h.level === 3 ? "pl-3" : h.level === 4 ? "pl-6" : ""} key={h.id}>
                      <a
                        className="inline-flex min-h-8 items-center text-[#43433E] hover:text-[#B93813]"
                        href={`#${h.id}`}
                      >
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
          ) : null}

          <div className={headings.length > 0 ? "lg:col-span-8" : "lg:col-span-10"}>
            <ArticleContentRenderer doc={article.contentJson} />
          </div>
        </div>
      </article>
    </div>
  );
}
