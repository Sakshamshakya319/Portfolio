import {
  Activity,
  ArrowUpRight,
  Edit3,
  FileText,
  FlaskConical,
  FolderKanban,
  Image as ImageIcon,
  PenLine,
  Plus,
  Server,
} from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { IMPLEMENTED_ADMIN_ROUTES, IMPLEMENTED_PUBLIC_ROUTES } from "@/constants/routes";
import { ContentStatusBadge } from "@/features/admin/components/content-status-badge";
import { getVerifiedAdminSession } from "@/server/auth/session";
import { getWorkspaceOverview } from "@/server/cms/overview";
import { createNeonSqlClient } from "@/server/db/neon";

export const dynamic = "force-dynamic";

export default async function AdminWorkspacePage() {
  const admin = await getVerifiedAdminSession();
  if (!admin) {
    redirect(IMPLEMENTED_ADMIN_ROUTES.login);
  }

  const sql = createNeonSqlClient();
  const overview = await getWorkspaceOverview(sql);
  const { stats, recentArticles, draftArticles, recentActivity } = overview;

  const statCards = [
    {
      label: "Published Articles",
      value: stats.publishedArticles,
      sub: `${stats.totalArticles} total essays`,
      href: "/admin/blog",
      icon: FileText,
    },
    {
      label: "Active Drafts",
      value: stats.draftArticles,
      sub: `${stats.archivedArticles} archived`,
      href: "/admin/blog",
      icon: PenLine,
    },
    {
      label: "Portfolio Projects",
      value: stats.publishedProjects,
      sub: `${stats.totalProjects} total entries`,
      href: "/admin/projects",
      icon: FolderKanban,
    },
    {
      label: "Media Assets",
      value: stats.mediaAssetsCount,
      sub: `${stats.totalExperiments} lab studies`,
      href: "/admin/media",
      icon: ImageIcon,
    },
  ] as const;

  return (
    <div className="min-w-0 space-y-8">
      {/* Welcome & Primary Editorial CTA */}
      <section className="flex min-w-0 flex-wrap items-center justify-between gap-4 rounded-md border border-[#E2E5E0] bg-white p-5 sm:p-6">
        <div className="space-y-1">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#545954]">
            Portfolio Studio · Content Workspace
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-[#171A17] sm:text-3xl">
            Welcome back, {admin.name}
          </h1>
          <p className="text-sm text-[#545954]">
            Manage Digital Journal essays, Selected Work case studies, and verified S3 media.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            className="inline-flex min-h-10 items-center gap-2 rounded-md border border-[#E2E5E0] bg-white px-4 text-sm font-medium text-[#171A17] hover:bg-[#F3F5F2]"
            href={IMPLEMENTED_PUBLIC_ROUTES.home}
          >
            <span>View Portfolio</span>
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
          <Link
            className="inline-flex min-h-10 items-center gap-2 rounded-md bg-[#25372D] px-4 text-sm font-medium text-white hover:bg-[#1B2921]"
            href="/admin/blog/new"
          >
            <Plus aria-hidden="true" className="h-4 w-4" />
            <span>Write New Article</span>
          </Link>
        </div>
      </section>

      {/* Database-Backed Content Statistics */}
      <section aria-label="Workspace content statistics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              className="group rounded-md border border-[#E2E5E0] bg-white p-5 transition-colors hover:border-[#B6BDB4]"
              href={card.href}
              key={card.label}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#545954]">
                  {card.label}
                </p>
                <Icon aria-hidden="true" className="h-4 w-4 text-[#25372D]" />
              </div>
              <p className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#171A17]">
                {card.value}
              </p>
              <p className="mt-1 text-xs text-[#545954] group-hover:text-[#171A17]">
                {card.sub}
              </p>
            </Link>
          );
        })}
      </section>

      {/* Quick Actions Bar */}
      <section aria-label="Quick actions" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <Link
          className="flex min-h-12 items-center gap-2.5 rounded-md border border-[#E2E5E0] bg-white px-4 text-sm font-medium text-[#171A17] hover:bg-[#EEF1EC]"
          href="/admin/blog/new"
        >
          <PenLine aria-hidden="true" className="h-4 w-4 text-[#25372D]" />
          <span>Write New Article</span>
        </Link>
        <Link
          className="flex min-h-12 items-center gap-2.5 rounded-md border border-[#E2E5E0] bg-white px-4 text-sm font-medium text-[#171A17] hover:bg-[#EEF1EC]"
          href="/admin/projects/new"
        >
          <FolderKanban aria-hidden="true" className="h-4 w-4 text-[#25372D]" />
          <span>Add Project</span>
        </Link>
        <Link
          className="flex min-h-12 items-center gap-2.5 rounded-md border border-[#E2E5E0] bg-white px-4 text-sm font-medium text-[#171A17] hover:bg-[#EEF1EC]"
          href="/admin/media"
        >
          <ImageIcon aria-hidden="true" className="h-4 w-4 text-[#25372D]" />
          <span>Upload Media</span>
        </Link>
        <Link
          className="flex min-h-12 items-center gap-2.5 rounded-md border border-[#E2E5E0] bg-white px-4 text-sm font-medium text-[#171A17] hover:bg-[#EEF1EC]"
          href="/admin/experiments"
        >
          <FlaskConical aria-hidden="true" className="h-4 w-4 text-[#25372D]" />
          <span>Inspect Lab</span>
        </Link>
        <Link
          className="flex min-h-12 items-center gap-2.5 rounded-md border border-[#E2E5E0] bg-white px-4 text-sm font-medium text-[#171A17] hover:bg-[#EEF1EC]"
          href="/admin/settings/system"
        >
          <Server aria-hidden="true" className="h-4 w-4 text-[#25372D]" />
          <span>System Health</span>
        </Link>
      </section>

      {/* Main Content Grid: Recent Articles & Draft Workspace */}
      <div className="grid min-w-0 gap-6 lg:grid-cols-12">
        <section className="min-w-0 overflow-hidden rounded-md border border-[#E2E5E0] bg-white lg:col-span-7">
          <div className="flex items-center justify-between border-b border-[#E2E5E0] px-5 py-4">
            <h2 className="text-base font-semibold text-[#171A17]">Recent Blog Posts</h2>
            <Link
              className="text-xs font-medium text-[#25372D] hover:underline"
              href="/admin/blog"
            >
              Manage all →
            </Link>
          </div>

          {recentArticles.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-sm font-medium text-[#171A17]">No articles created yet</p>
              <p className="mt-1 text-xs text-[#545954]">
                Start your first technical essay inside the Digital Journal editor.
              </p>
              <Link
                className="mt-4 inline-flex min-h-9 items-center gap-1.5 rounded-md bg-[#25372D] px-3.5 text-xs font-medium text-white"
                href="/admin/blog/new"
              >
                <Plus aria-hidden="true" className="h-3.5 w-3.5" />
                <span>Write New Article</span>
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#E2E5E0]">
              {recentArticles.map((article) => (
                <li
                  className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 hover:bg-[#F7F8F6]"
                  key={article.id}
                >
                  <div className="min-w-0 flex-1">
                    <Link
                      className="block truncate text-sm font-semibold text-[#171A17] hover:underline"
                      href={`/admin/blog/${article.id}/edit`}
                    >
                      {article.title}
                    </Link>
                    <p className="mt-0.5 font-mono text-[11px] text-[#545954]">
                      {article.category} · {article.readingMinutes} min read · Updated{" "}
                      {new Date(article.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <ContentStatusBadge status={article.status} />
                    <Link
                      aria-label={`Edit ${article.title}`}
                      className="inline-flex h-8 items-center gap-1 rounded border border-[#E2E5E0] bg-white px-2.5 text-xs font-medium text-[#171A17] hover:bg-[#F3F5F2]"
                      href={`/admin/blog/${article.id}/edit`}
                    >
                      <Edit3 aria-hidden="true" className="h-3 w-3" />
                      <span>Edit</span>
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Right Column: Draft Workspace & Recent Genuine Activity */}
        <div className="min-w-0 space-y-6 lg:col-span-5">
          <section className="min-w-0 overflow-hidden rounded-md border border-[#E2E5E0] bg-white">
            <div className="flex items-center justify-between border-b border-[#E2E5E0] px-5 py-4">
              <h2 className="text-base font-semibold text-[#171A17]">Draft Workspace</h2>
              <Link
                className="text-xs font-medium text-[#25372D] hover:underline"
                href="/admin/blog/new"
              >
                + New draft
              </Link>
            </div>

            {draftArticles.length === 0 ? (
              <div className="p-6 text-center">
                <p className="text-sm font-medium text-[#171A17]">No unpublished drafts</p>
                <p className="mt-1 text-xs text-[#545954]">
                  All current essays are published or archived. Start a new draft whenever ready.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-[#E2E5E0]">
                {draftArticles.map((draft) => (
                  <li className="flex items-center justify-between gap-3 px-5 py-3" key={draft.id}>
                    <div className="min-w-0">
                      <Link
                        className="block truncate text-sm font-medium text-[#171A17] hover:underline"
                        href={`/admin/blog/${draft.id}/edit`}
                      >
                        {draft.title}
                      </Link>
                      <p className="font-mono text-[11px] text-[#545954]">
                        {draft.wordCount} words · {new Date(draft.updatedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <Link
                      className="shrink-0 rounded border border-[#E2E5E0] bg-[#F7F8F6] px-2.5 py-1 text-xs font-medium text-[#171A17] hover:bg-[#EEF1EC]"
                      href={`/admin/blog/${draft.id}/edit`}
                    >
                      Resume
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="min-w-0 overflow-hidden rounded-md border border-[#E2E5E0] bg-white">
            <div className="flex items-center justify-between border-b border-[#E2E5E0] px-5 py-4">
              <h2 className="text-base font-semibold text-[#171A17]">Recent Activity</h2>
              <Link
                className="text-xs font-medium text-[#25372D] hover:underline"
                href="/admin/activity"
              >
                View log →
              </Link>
            </div>

            {recentActivity.length === 0 ? (
              <div className="p-6 text-center">
                <Activity aria-hidden="true" className="mx-auto h-6 w-6 text-[#838882]" />
                <p className="mt-2 text-xs text-[#545954]">
                  No recorded CMS events yet. Creating, saving, or publishing content will
                  appear here cleanly.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-[#E2E5E0]">
                {recentActivity.map((ev) => (
                  <li className="px-5 py-3" key={ev.id}>
                    <p className="text-xs font-medium text-[#171A17]">
                      {ev.actorName}{" "}
                      <span className="font-normal text-[#545954]">
                        {ev.action.replace(/_/g, " ")}
                      </span>{" "}
                      “{ev.entityTitle}”
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-[#545954]">
                      {new Date(ev.createdAt).toLocaleString()}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
