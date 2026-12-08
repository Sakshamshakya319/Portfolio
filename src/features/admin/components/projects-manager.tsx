"use client";

import { Edit3, FolderKanban, Plus, Star, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { CmsProjectRecord } from "@/lib/cms/types";
import { ConfirmDialog } from "./confirm-dialog";
import { ContentStatusBadge } from "./content-status-badge";
import { useStudioToast } from "./studio-toast";

export function ProjectsManager({
  initialProjects,
}: Readonly<{
  initialProjects: readonly CmsProjectRecord[];
}>) {
  const router = useRouter();
  const { notify } = useStudioToast();
  const [projects, setProjects] = useState<CmsProjectRecord[]>([
    ...initialProjects,
  ]);
  const [deleteTarget, setDeleteTarget] = useState<CmsProjectRecord | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/admin/projects/${deleteTarget.id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        notify({ title: "Delete failed", variant: "error" });
        return;
      }
      setProjects((prev) => prev.filter((p) => p.id !== deleteTarget.id));
      notify({ title: "Project deleted", variant: "success" });
      setDeleteTarget(null);
      router.refresh();
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#171A17]">
            Projects
          </h1>
          <p className="mt-1 text-sm text-[#545954]">
            Manage case studies published to Selected Work and `/work/[slug]`.
          </p>
        </div>

        <Link
          className="inline-flex min-h-10 items-center gap-2 rounded-md bg-[#25372D] px-4 text-sm font-medium text-white hover:bg-[#1B2921]"
          href="/admin/projects/new"
        >
          <Plus aria-hidden="true" className="h-4 w-4" />
          <span>Add Project</span>
        </Link>
      </div>

      {projects.length === 0 ? (
        <div className="rounded-md border border-[#E2E5E0] bg-white p-12 text-center">
          <FolderKanban aria-hidden="true" className="mx-auto h-9 w-9 text-[#838882]" />
          <p className="mt-3 text-sm font-semibold text-[#171A17]">No projects yet</p>
          <Link
            className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-md bg-[#25372D] px-4 text-sm font-medium text-white"
            href="/admin/projects/new"
          >
            <Plus aria-hidden="true" className="h-4 w-4" />
            <span>Add Project</span>
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((proj) => (
            <div
              className="flex flex-col justify-between gap-4 rounded-md border border-[#E2E5E0] bg-white p-5"
              key={proj.id}
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#545954]">
                    {proj.featured ? (
                      <Star
                        aria-hidden="true"
                        className="h-3.5 w-3.5 fill-amber-400 text-amber-500"
                      />
                    ) : null}
                    <span>{proj.category}</span>
                  </span>
                  <ContentStatusBadge status={proj.status} />
                </div>

                <h2 className="text-lg font-semibold text-[#171A17]">{proj.title}</h2>
                <p className="line-clamp-2 text-sm text-[#545954]">{proj.tagline}</p>
                <p className="font-mono text-xs text-[#545954]">/work/{proj.slug}</p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E5E0] pt-3">
                <span className="font-mono text-[11px] text-[#545954]">
                  Updated {new Date(proj.updatedAt).toLocaleDateString()}
                </span>

                <div className="flex items-center gap-2">
                  <Link
                    className="inline-flex min-h-9 items-center gap-1.5 rounded border border-[#E2E5E0] bg-white px-3 text-xs font-medium text-[#171A17] hover:bg-[#F3F5F2]"
                    href={`/admin/projects/${proj.id}/edit`}
                  >
                    <Edit3 aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>Edit</span>
                  </Link>
                  <button
                    aria-label={`Delete ${proj.title}`}
                    className="inline-flex min-h-9 items-center rounded border border-red-200 bg-red-50 px-2.5 text-xs text-red-700 hover:bg-red-100"
                    onClick={() => setDeleteTarget(proj)}
                    type="button"
                  >
                    <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        confirmLabel="Delete project"
        description={`Delete "${deleteTarget?.title ?? ""}" from Portfolio Studio?`}
        destructive
        isBusy={isDeleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void handleDelete()}
        open={Boolean(deleteTarget)}
        title="Delete project?"
      />
    </div>
  );
}
