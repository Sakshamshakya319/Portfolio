"use client";

import {
  Edit3,
  FileText,
  Plus,
  Search,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { buildPublicMediaUrl } from "@/lib/cms/slug";
import {
  ARTICLE_CATEGORIES,
  type ArticleStatus,
  type CmsArticleSummary,
} from "@/lib/cms/types";
import { ArticleMoreActions } from "./article-more-actions";
import { ConfirmDialog } from "./confirm-dialog";
import { ContentStatusBadge } from "./content-status-badge";
import { useStudioToast } from "./studio-toast";

type BlogManagementTableProps = Readonly<{
  initialArticles: readonly CmsArticleSummary[];
}>;

type SortBy = "updated" | "published" | "title";

export function BlogManagementTable({
  initialArticles,
}: BlogManagementTableProps) {
  const router = useRouter();
  const { notify } = useStudioToast();

  const [articles, setArticles] = useState<CmsArticleSummary[]>([
    ...initialArticles,
  ]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | ArticleStatus>("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortBy, setSortBy] = useState<SortBy>("updated");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<CmsArticleSummary | null>(
    null,
  );
  const [isDeleting, setIsDeleting] = useState(false);

  const handleStatusChange = async (
    article: CmsArticleSummary,
    nextStatus: ArticleStatus,
  ) => {
    setBusyId(article.id);
    try {
      const res = await fetch(`/api/admin/articles/${article.id}/status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      const body = (await res.json().catch(() => null)) as
        | { success: true; data: { article: CmsArticleSummary } }
        | { success: false; error?: { message?: string } }
        | null;

      if (!res.ok || !body || !body.success) {
        notify({
          title: "Action failed",
          description:
            body && !body.success && body.error?.message
              ? body.error.message
              : "Could not change status.",
          variant: "error",
        });
        return;
      }

      setArticles((previous) =>
        previous.map((current) =>
          current.id === article.id ? body.data.article : current,
        ),
      );
      notify({
        title:
          nextStatus === "published"
            ? "Article published"
            : nextStatus === "draft"
              ? "Moved to drafts"
              : "Article archived",
        description: body.data.article.title,
        variant: "success",
      });
      router.refresh();
    } finally {
      setBusyId(null);
    }
  };

  const handleDuplicate = async (article: CmsArticleSummary) => {
    setBusyId(article.id);
    try {
      const res = await fetch(`/api/admin/articles/${article.id}/duplicate`, {
        method: "POST",
      });
      const body = (await res.json().catch(() => null)) as
        | { success: true; data: { article: CmsArticleSummary } }
        | { success: false; error?: { message?: string } }
        | null;

      if (!res.ok || !body || !body.success) {
        notify({ title: "Duplicate failed", variant: "error" });
        return;
      }
      setArticles((previous) => [body.data.article, ...previous]);
      notify({ title: "Article duplicated as Draft", variant: "success" });
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/admin/articles/${deleteTarget.id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        notify({ title: "Delete failed", variant: "error" });
        return;
      }
      setArticles((previous) =>
        previous.filter((article) => article.id !== deleteTarget.id),
      );
      notify({
        title: "Article deleted",
        description: deleteTarget.title,
        variant: "success",
      });
      setDeleteTarget(null);
      router.refresh();
    } finally {
      setIsDeleting(false);
    }
  };

  const filteredArticles = articles
    .filter((article) => {
      if (statusFilter !== "all" && article.status !== statusFilter) {
        return false;
      }
      if (categoryFilter !== "all" && article.category !== categoryFilter) {
        return false;
      }
      if (search.trim()) {
        const query = search.trim().toLowerCase();
        return (
          article.title.toLowerCase().includes(query) ||
          article.slug.toLowerCase().includes(query) ||
          article.category.toLowerCase().includes(query)
        );
      }
      return true;
    })
    .sort((first, second) => {
      if (sortBy === "title") {
        return first.title.localeCompare(second.title);
      }
      if (sortBy === "published") {
        return (second.publishedAt ?? "").localeCompare(
          first.publishedAt ?? "",
        );
      }
      return second.updatedAt.localeCompare(first.updatedAt);
    });

  return (
    <div className="blog-management-layout @container/blog-management min-w-0 space-y-5">
      <header className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold tracking-tight text-[#171A17]">
            Blog Posts
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-[#545954]">
            Write, draft, preview, and publish articles to the public Digital Journal.
          </p>
        </div>

        <Link
          className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 self-start rounded-md bg-[#25372D] px-4 text-sm font-medium text-white hover:bg-[#1B2921] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25372D] sm:self-auto"
          href="/admin/blog/new"
        >
          <Plus aria-hidden="true" className="h-4 w-4" />
          <span>New Article</span>
        </Link>
      </header>

      <section
        aria-label="Filter blog posts"
        className="flex min-w-0 flex-col gap-3 rounded-md border border-[#E2E5E0] bg-white p-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between"
      >
        <div
          aria-label="Filter by publication status"
          className="flex min-w-0 flex-wrap items-center gap-0.5 rounded-md bg-[#F7F8F6] p-1"
          role="group"
        >
          {(["all", "published", "draft", "archived"] as const).map(
            (status) => (
              <button
                aria-pressed={statusFilter === status}
                className={`min-h-8 rounded px-2.5 text-xs font-medium capitalize transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#25372D] sm:px-3 ${
                  statusFilter === status
                    ? "bg-white text-[#171A17] shadow-xs"
                    : "text-[#545954] hover:text-[#171A17]"
                }`}
                key={status}
                onClick={() => setStatusFilter(status)}
                type="button"
              >
                {status}
              </button>
            ),
          )}
        </div>

        <div className="grid min-w-0 grid-cols-2 gap-2 sm:flex sm:flex-1 sm:flex-wrap sm:items-center sm:justify-end">
          <div className="relative col-span-2 min-w-0 sm:col-auto sm:w-56 sm:shrink-0">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#545954]"
            />
            <input
              aria-label="Search blog posts"
              className="min-h-9 w-full min-w-0 rounded-md border border-[#E2E5E0] bg-white pl-9 pr-3 text-xs text-[#171A17] outline-none focus:border-[#25372D] focus-visible:ring-2 focus-visible:ring-[#25372D]/20"
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search title or slug…"
              type="search"
              value={search}
            />
          </div>

          <select
            aria-label="Filter by category"
            className="min-h-9 w-full min-w-0 rounded-md border border-[#E2E5E0] bg-white px-2.5 text-xs text-[#171A17] outline-none focus:border-[#25372D] focus-visible:ring-2 focus-visible:ring-[#25372D]/20 sm:w-auto"
            onChange={(event) => setCategoryFilter(event.target.value)}
            value={categoryFilter}
          >
            <option value="all">All categories</option>
            {ARTICLE_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <select
            aria-label="Sort articles"
            className="min-h-9 w-full min-w-0 rounded-md border border-[#E2E5E0] bg-white px-2.5 text-xs text-[#171A17] outline-none focus:border-[#25372D] focus-visible:ring-2 focus-visible:ring-[#25372D]/20 sm:w-auto"
            onChange={(event) => setSortBy(event.target.value as SortBy)}
            value={sortBy}
          >
            <option value="updated">Sort: Recently updated</option>
            <option value="published">Sort: Published date</option>
            <option value="title">Sort: Title A–Z</option>
          </select>
        </div>
      </section>

      {filteredArticles.length === 0 ? (
        <div className="rounded-md border border-[#E2E5E0] bg-white px-5 py-12 text-center">
          <FileText
            aria-hidden="true"
            className="mx-auto h-9 w-9 text-[#838882]"
          />
          <h2 className="mt-3 text-base font-semibold text-[#171A17]">
            No articles match your filters
          </h2>
          <p className="mt-1 text-sm text-[#545954]">
            Write a new essay or adjust your status and search filters.
          </p>
          <Link
            className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-md bg-[#25372D] px-4 text-sm font-medium text-white hover:bg-[#1B2921] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25372D]"
            href="/admin/blog/new"
          >
            <Plus aria-hidden="true" className="h-4 w-4" />
            <span>Write New Article</span>
          </Link>
        </div>
      ) : (
        <>
          <div className="blog-table-view min-w-0 rounded-md border border-[#E2E5E0] bg-white">
            <table className="blog-article-table w-full border-collapse text-left text-sm">
              <colgroup>
                <col className="blog-article-col" />
                <col className="blog-detail-col" />
                <col className="blog-status-col" />
                <col className="blog-detail-col" />
                <col className="blog-detail-col" />
                <col className="blog-actions-col" />
              </colgroup>
              <thead>
                <tr className="border-b border-[#E2E5E0] bg-[#FAFBF9] font-mono text-[10px] uppercase tracking-[0.12em] text-[#545954]">
                  <th className="px-3 py-3 font-medium sm:px-4">Article</th>
                  <th className="blog-detail-column px-3 py-3 font-medium">
                    Category
                  </th>
                  <th className="px-3 py-3 font-medium">Status</th>
                  <th className="blog-detail-column px-3 py-3 font-medium">
                    Reading
                  </th>
                  <th className="blog-detail-column px-3 py-3 font-medium">
                    Updated
                  </th>
                  <th className="px-2 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E5E0]">
                {filteredArticles.map((article) => (
                  <tr className="transition-colors hover:bg-[#F7F8F6]" key={article.id}>
                    <td className="min-w-0 px-3 py-3 sm:px-4">
                      <ArticleIdentity article={article} compact />
                    </td>
                    <td className="blog-detail-column px-3 py-3 text-xs text-[#545954]">
                      <span className="line-clamp-2 break-words">
                        {article.category}
                      </span>
                    </td>
                    <td className="px-2 py-3 sm:px-3">
                      <ContentStatusBadge status={article.status} />
                    </td>
                    <td className="blog-detail-column whitespace-nowrap px-3 py-3 font-mono text-[11px] text-[#545954]">
                      {article.readingMinutes} min
                    </td>
                    <td className="blog-detail-column whitespace-nowrap px-3 py-3 text-xs text-[#545954]">
                      {formatArticleDate(article.updatedAt)}
                    </td>
                    <td className="px-2 py-2 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          aria-label={`Edit ${article.title}`}
                          className="inline-flex min-h-9 items-center gap-1 rounded border border-[#E2E5E0] bg-white px-2.5 text-xs font-medium text-[#171A17] hover:bg-[#F3F5F2] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#25372D]"
                          href={`/admin/blog/${article.id}/edit`}
                        >
                          <Edit3 aria-hidden="true" className="h-3.5 w-3.5" />
                          <span>Edit</span>
                        </Link>
                        <ArticleMoreActions
                          article={article}
                          busy={busyId === article.id}
                          onDelete={() => setDeleteTarget(article)}
                          onDuplicate={() => void handleDuplicate(article)}
                          onStatusChange={(status) =>
                            void handleStatusChange(article, status)
                          }
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="blog-card-view min-w-0 gap-2.5">
            {filteredArticles.map((article) => (
              <article
                className="min-w-0 rounded-md border border-[#E2E5E0] bg-white p-3.5 sm:p-4"
                key={article.id}
              >
                <div className="flex min-w-0 items-start gap-3">
                  <ArticleThumbnail article={article} compact={false} />
                  <div className="min-w-0 flex-1 pt-0.5">
                    <Link
                      className="line-clamp-2 break-words text-sm font-semibold leading-snug text-[#171A17] hover:text-[#25372D] hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25372D]"
                      href={`/admin/blog/${article.id}/edit`}
                      title={article.title}
                    >
                      {article.title}
                    </Link>
                    <p
                      className="mt-1 truncate font-mono text-[11px] text-[#6B706B]"
                      title={`/blog/${article.slug}`}
                    >
                      /blog/{article.slug}
                    </p>
                  </div>
                  <ArticleMoreActions
                    article={article}
                    busy={busyId === article.id}
                    onDelete={() => setDeleteTarget(article)}
                    onDuplicate={() => void handleDuplicate(article)}
                    onStatusChange={(status) =>
                      void handleStatusChange(article, status)
                    }
                  />
                </div>

                <div className="mt-3 flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-2 border-t border-[#E2E5E0] pt-3">
                  <ContentStatusBadge status={article.status} />
                  <span className="max-w-full truncate text-xs font-medium text-[#434943]">
                    {article.category}
                  </span>
                  <span className="text-xs text-[#6B706B]">
                    {article.readingMinutes} min read
                  </span>
                  <span className="text-xs text-[#6B706B]">
                    Updated {formatArticleDate(article.updatedAt)}
                  </span>
                </div>

                <div className="mt-3 border-t border-[#E2E5E0] pt-3">
                  <Link
                    aria-label={`Edit ${article.title}`}
                    className="inline-flex min-h-9 w-full items-center justify-center gap-1.5 rounded border border-[#E2E5E0] bg-[#F7F8F6] px-3 text-xs font-medium text-[#171A17] hover:bg-[#F0F2EF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25372D]"
                    href={`/admin/blog/${article.id}/edit`}
                  >
                    <Edit3 aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>Edit article</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </>
      )}

      <ConfirmDialog
        confirmLabel="Delete article"
        description={`Permanently delete "${deleteTarget?.title ?? ""}"? If published, its public Digital Journal page will be removed.`}
        destructive
        isBusy={isDeleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void handleDelete()}
        open={Boolean(deleteTarget)}
        title="Delete article?"
      />
    </div>
  );
}

function ArticleIdentity({
  article,
  compact,
}: Readonly<{ article: CmsArticleSummary; compact: boolean }>) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <ArticleThumbnail article={article} compact={compact} />
      <div className="min-w-0 flex-1">
        <Link
          className="line-clamp-2 break-words text-sm font-semibold leading-snug text-[#171A17] hover:text-[#25372D] hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25372D]"
          href={`/admin/blog/${article.id}/edit`}
          title={article.title}
        >
          {article.title}
        </Link>
        <p
          className="mt-0.5 truncate font-mono text-[11px] text-[#6B706B]"
          title={`/blog/${article.slug}`}
        >
          /blog/{article.slug}
        </p>
        <div className="blog-article-compact-meta mt-1 min-w-0 flex-wrap gap-x-2 gap-y-0.5 text-[11px] text-[#6B706B]">
          <span className="truncate font-medium text-[#434943]">
            {article.category}
          </span>
          <span>{article.readingMinutes} min read</span>
          <span>Updated {formatArticleDate(article.updatedAt)}</span>
        </div>
      </div>
    </div>
  );
}

function ArticleThumbnail({
  article,
  compact,
}: Readonly<{ article: CmsArticleSummary; compact: boolean }>) {
  const sizeClass = compact ? "h-10 w-12" : "h-11 w-14";

  if (article.coverMediaKey) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        alt=""
        className={`${sizeClass} shrink-0 rounded border border-[#E2E5E0] object-cover`}
        src={buildPublicMediaUrl(article.coverMediaKey)}
      />
    );
  }

  return (
    <div
      className={`${sizeClass} flex shrink-0 items-center justify-center rounded border border-[#E2E5E0] bg-[#EEF1EC]`}
    >
      <FileText aria-hidden="true" className="h-4 w-4 text-[#838882]" />
    </div>
  );
}

function formatArticleDate(value: string): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}
