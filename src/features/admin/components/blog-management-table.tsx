"use client";

import {
  Archive,
  CopyPlus,
  Edit3,
  Eye,
  FileText,
  Globe,
  Plus,
  RotateCcw,
  Search,
  Trash2,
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
import { ConfirmDialog } from "./confirm-dialog";
import { ContentStatusBadge } from "./content-status-badge";
import { useStudioToast } from "./studio-toast";

export function BlogManagementTable({
  initialArticles,
}: Readonly<{
  initialArticles: readonly CmsArticleSummary[];
}>) {
  const router = useRouter();
  const { notify } = useStudioToast();

  const [articles, setArticles] = useState<CmsArticleSummary[]>([
    ...initialArticles,
  ]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | ArticleStatus>("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortBy, setSortBy] = useState<"updated" | "published" | "title">(
    "updated",
  );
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

      setArticles((prev) =>
        prev.map((a) => (a.id === article.id ? body.data.article : a)),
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
      setArticles((prev) => [body.data.article, ...prev]);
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
      setArticles((prev) => prev.filter((a) => a.id !== deleteTarget.id));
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

  const filtered = articles
    .filter((a) => {
      if (statusFilter !== "all" && a.status !== statusFilter) return false;
      if (categoryFilter !== "all" && a.category !== categoryFilter) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        return (
          a.title.toLowerCase().includes(q) ||
          a.slug.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q)
        );
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "title") {
        return a.title.localeCompare(b.title);
      }
      if (sortBy === "published") {
        return (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "");
      }
      return b.updatedAt.localeCompare(a.updatedAt);
    });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#171A17]">
            Blog Posts
          </h1>
          <p className="mt-1 text-sm text-[#545954]">
            Write, draft, preview, and publish articles to the public Digital Journal.
          </p>
        </div>

        <Link
          className="inline-flex min-h-10 items-center gap-2 rounded-md bg-[#25372D] px-4 text-sm font-medium text-white hover:bg-[#1B2921]"
          href="/admin/blog/new"
        >
          <Plus aria-hidden="true" className="h-4 w-4" />
          <span>New Article</span>
        </Link>
      </div>

      {/* Filters Toolbar */}
      <div className="flex flex-col gap-3 rounded-md border border-[#E2E5E0] bg-white p-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1 rounded-md bg-[#F7F8F6] p-1">
          {(["all", "published", "draft", "archived"] as const).map((tab) => (
            <button
              className={`min-h-8 rounded px-3 text-xs font-medium capitalize transition-colors ${
                statusFilter === tab
                  ? "bg-white text-[#171A17] shadow-xs"
                  : "text-[#545954] hover:text-[#171A17]"
              }`}
              key={tab}
              onClick={() => setStatusFilter(tab)}
              type="button"
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative min-w-[200px] flex-1 sm:w-56">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#545954]"
            />
            <input
              aria-label="Search blog posts"
              className="min-h-9 w-full rounded-md border border-[#E2E5E0] bg-white pl-9 pr-3 text-xs text-[#171A17] outline-none focus:border-[#25372D]"
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search title or slug…"
              type="search"
              value={search}
            />
          </div>

          <select
            aria-label="Filter by category"
            className="min-h-9 rounded-md border border-[#E2E5E0] bg-white px-2.5 text-xs text-[#171A17]"
            onChange={(e) => setCategoryFilter(e.target.value)}
            value={categoryFilter}
          >
            <option value="all">All categories</option>
            {ARTICLE_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            aria-label="Sort articles"
            className="min-h-9 rounded-md border border-[#E2E5E0] bg-white px-2.5 text-xs text-[#171A17]"
            onChange={(e) =>
              setSortBy(e.target.value as "updated" | "published" | "title")
            }
            value={sortBy}
          >
            <option value="updated">Sort: Recently updated</option>
            <option value="published">Sort: Published date</option>
            <option value="title">Sort: Title A–Z</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-md border border-[#E2E5E0] bg-white p-12 text-center">
          <FileText aria-hidden="true" className="mx-auto h-9 w-9 text-[#838882]" />
          <h2 className="mt-3 text-base font-semibold text-[#171A17]">
            No articles match your filters
          </h2>
          <p className="mt-1 text-sm text-[#545954]">
            Write a new essay or adjust your status/search filters.
          </p>
          <Link
            className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-md bg-[#25372D] px-4 text-sm font-medium text-white hover:bg-[#1B2921]"
            href="/admin/blog/new"
          >
            <Plus aria-hidden="true" className="h-4 w-4" />
            <span>Write New Article</span>
          </Link>
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden overflow-x-auto rounded-md border border-[#E2E5E0] bg-white lg:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E2E5E0] bg-[#FAFBF9] font-mono text-[11px] uppercase tracking-wider text-[#545954]">
                  <th className="px-4 py-3 font-medium">Article</th>
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Reading</th>
                  <th className="px-4 py-3 font-medium">Updated</th>
                  <th className="px-4 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E5E0]">
                {filtered.map((article) => (
                  <tr className="hover:bg-[#F7F8F6]" key={article.id}>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        {article.coverMediaKey ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            alt=""
                            className="h-10 w-14 shrink-0 rounded border border-[#E2E5E0] object-cover"
                            src={buildPublicMediaUrl(article.coverMediaKey)}
                          />
                        ) : (
                          <div className="flex h-10 w-14 shrink-0 items-center justify-center rounded border border-[#E2E5E0] bg-[#EEF1EC]">
                            <FileText aria-hidden="true" className="h-4 w-4 text-[#838882]" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <Link
                            className="block truncate font-semibold text-[#171A17] hover:text-[#25372D] hover:underline"
                            href={`/admin/blog/${article.id}/edit`}
                          >
                            {article.title}
                          </Link>
                          <p className="truncate font-mono text-xs text-[#545954]">
                            /blog/{article.slug}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#545954]">
                      {article.category}
                    </td>
                    <td className="px-4 py-3.5">
                      <ContentStatusBadge status={article.status} />
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-[#545954]">
                      {article.readingMinutes} min
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-[#545954]">
                      {new Date(article.updatedAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <Link
                          aria-label={`Edit ${article.title}`}
                          className="inline-flex min-h-8 items-center gap-1 rounded border border-[#E2E5E0] bg-white px-2.5 text-xs font-medium text-[#171A17] hover:bg-[#F3F5F2]"
                          href={`/admin/blog/${article.id}/edit`}
                        >
                          <Edit3 aria-hidden="true" className="h-3.5 w-3.5" />
                          <span>Edit</span>
                        </Link>
                        <Link
                          aria-label={`Preview ${article.title}`}
                          className="inline-flex min-h-8 items-center gap-1 rounded border border-[#E2E5E0] bg-white px-2 text-xs text-[#545954] hover:text-[#171A17]"
                          href={`/admin/blog/${article.id}/preview`}
                          title="Preview"
                        >
                          <Eye aria-hidden="true" className="h-3.5 w-3.5" />
                        </Link>
                        {article.status === "published" ? (
                          <button
                            aria-label={`Unpublish ${article.title}`}
                            className="inline-flex min-h-8 items-center rounded border border-[#E2E5E0] bg-white px-2 text-xs text-[#545954] hover:text-[#171A17]"
                            disabled={busyId === article.id}
                            onClick={() => void handleStatusChange(article, "draft")}
                            title="Unpublish"
                            type="button"
                          >
                            <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
                          </button>
                        ) : (
                          <button
                            aria-label={`Publish ${article.title}`}
                            className="inline-flex min-h-8 items-center rounded border border-[#BBF7D0] bg-[#ECFDF3] px-2 text-xs text-[#166534] hover:bg-emerald-100"
                            disabled={busyId === article.id}
                            onClick={() =>
                              void handleStatusChange(article, "published")
                            }
                            title="Publish"
                            type="button"
                          >
                            <Globe aria-hidden="true" className="h-3.5 w-3.5" />
                          </button>
                        )}
                        <button
                          aria-label={`Archive ${article.title}`}
                          className="inline-flex min-h-8 items-center rounded border border-[#E2E5E0] bg-white px-2 text-xs text-[#545954] hover:text-[#171A17]"
                          disabled={busyId === article.id || article.status === "archived"}
                          onClick={() => void handleStatusChange(article, "archived")}
                          title="Archive"
                          type="button"
                        >
                          <Archive aria-hidden="true" className="h-3.5 w-3.5" />
                        </button>
                        <button
                          aria-label={`Duplicate ${article.title}`}
                          className="inline-flex min-h-8 items-center rounded border border-[#E2E5E0] bg-white px-2 text-xs text-[#545954] hover:text-[#171A17]"
                          disabled={busyId === article.id}
                          onClick={() => void handleDuplicate(article)}
                          title="Duplicate"
                          type="button"
                        >
                          <CopyPlus aria-hidden="true" className="h-3.5 w-3.5" />
                        </button>
                        <button
                          aria-label={`Delete ${article.title}`}
                          className="inline-flex min-h-8 items-center rounded border border-red-200 bg-red-50 px-2 text-xs text-red-700 hover:bg-red-100"
                          onClick={() => setDeleteTarget(article)}
                          title="Delete"
                          type="button"
                        >
                          <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile & Tablet Card View */}
          <div className="space-y-3 lg:hidden">
            {filtered.map((article) => (
              <div
                className="space-y-3 rounded-md border border-[#E2E5E0] bg-white p-4"
                key={article.id}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <Link
                      className="block font-semibold text-[#171A17] hover:underline"
                      href={`/admin/blog/${article.id}/edit`}
                    >
                      {article.title}
                    </Link>
                    <p className="mt-0.5 truncate font-mono text-xs text-[#545954]">
                      /blog/{article.slug}
                    </p>
                  </div>
                  <ContentStatusBadge status={article.status} />
                </div>

                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-[#545954]">
                  <span>{article.category}</span>
                  <span>·</span>
                  <span>{article.readingMinutes} min read</span>
                  <span>·</span>
                  <span>{new Date(article.updatedAt).toLocaleDateString()}</span>
                </div>

                <div className="flex flex-wrap items-center gap-2 border-t border-[#E2E5E0] pt-3">
                  <Link
                    className="inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded border border-[#E2E5E0] bg-[#F7F8F6] px-3 text-xs font-medium text-[#171A17]"
                    href={`/admin/blog/${article.id}/edit`}
                  >
                    <Edit3 aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>Edit</span>
                  </Link>
                  <Link
                    className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded border border-[#E2E5E0] bg-white px-3 text-xs font-medium text-[#171A17]"
                    href={`/admin/blog/${article.id}/preview`}
                  >
                    <Eye aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>Preview</span>
                  </Link>
                  {article.status !== "published" ? (
                    <button
                      className="inline-flex min-h-9 items-center gap-1.5 rounded bg-[#25372D] px-3 text-xs font-medium text-white"
                      disabled={busyId === article.id}
                      onClick={() => void handleStatusChange(article, "published")}
                      type="button"
                    >
                      <Globe aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>Publish</span>
                    </button>
                  ) : (
                    <button
                      className="inline-flex min-h-9 items-center gap-1.5 rounded border border-[#E2E5E0] bg-white px-3 text-xs font-medium text-[#171A17]"
                      disabled={busyId === article.id}
                      onClick={() => void handleStatusChange(article, "draft")}
                      type="button"
                    >
                      <span>Unpublish</span>
                    </button>
                  )}
                  <button
                    aria-label={`Delete ${article.title}`}
                    className="inline-flex min-h-9 items-center justify-center rounded border border-red-200 bg-red-50 px-2.5 text-xs text-red-700"
                    onClick={() => setDeleteTarget(article)}
                    type="button"
                  >
                    <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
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
