"use client";

import { ArrowLeft, Loader2, Save } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { buildPublicMediaUrl, slugifyCmsText } from "@/lib/cms/slug";
import type { CmsProjectRecord, ProjectStatus } from "@/lib/cms/types";
import { MediaPickerDialog } from "./media-picker-dialog";
import { useStudioToast } from "./studio-toast";

export function ProjectEditorForm({
  initialProject,
}: Readonly<{
  initialProject: CmsProjectRecord | null;
}>) {
  const router = useRouter();
  const { notify } = useStudioToast();

  const [title, setTitle] = useState(initialProject?.title ?? "");
  const [slug, setSlug] = useState(initialProject?.slug ?? "");
  const [tagline, setTagline] = useState(initialProject?.tagline ?? "");
  const [category, setCategory] = useState(initialProject?.category ?? "Web Platforms");
  const [status, setStatus] = useState<ProjectStatus>(initialProject?.status ?? "draft");
  const [featured, setFeatured] = useState(initialProject?.featured ?? false);
  const [statusLabel, setStatusLabel] = useState(initialProject?.statusLabel ?? "Active Case Study");
  const [role, setRole] = useState(initialProject?.role ?? "Full-Stack Product Engineer");
  const [timeframe, setTimeframe] = useState(initialProject?.timeframe ?? "2026");
  const [previewImage, setPreviewImage] = useState(initialProject?.previewImage ?? "");
  const [previewAlt, setPreviewAlt] = useState(initialProject?.previewAlt ?? "");
  const [summary, setSummary] = useState(initialProject?.summary ?? "");
  const [problemStatement, setProblemStatement] = useState(initialProject?.problemStatement ?? "");
  const [approach, setApproach] = useState(initialProject?.approach ?? "");
  const [highlightsText, setHighlightsText] = useState(
    (initialProject?.highlights ?? []).join("\n"),
  );
  const [stackText, setStackText] = useState((initialProject?.stack ?? []).join(", "));
  const [outcomeNote, setOutcomeNote] = useState(initialProject?.outcomeNote ?? "");
  const [availabilityNote, setAvailabilityNote] = useState(
    initialProject?.availabilityNote ?? "",
  );
  const [isSaving, setIsSaving] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      notify({ title: "Project title is required", variant: "error" });
      return;
    }
    setIsSaving(true);
    try {
      const payload = {
        title: title.trim(),
        slug: slug.trim() || slugifyCmsText(title),
        tagline: tagline.trim(),
        category: category.trim(),
        status,
        featured,
        statusLabel: statusLabel.trim(),
        role: role.trim(),
        timeframe: timeframe.trim(),
        previewImage: previewImage.trim(),
        previewAlt: previewAlt.trim(),
        summary: summary.trim(),
        problemStatement: problemStatement.trim(),
        approach: approach.trim(),
        highlights: highlightsText
          .split("\n")
          .map((l) => l.trim())
          .filter(Boolean),
        stack: stackText
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        outcomeNote: outcomeNote.trim(),
        availabilityNote: availabilityNote.trim(),
      };

      const url = initialProject
        ? `/api/admin/projects/${initialProject.id}`
        : "/api/admin/projects";
      const method = initialProject ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await res.json().catch(() => null)) as
        | { success: true; data: { project: CmsProjectRecord } }
        | { success: false; error?: { message?: string } }
        | null;

      if (!res.ok || !body || !body.success) {
        notify({
          title: "Save failed",
          description:
            body && !body.success && body.error?.message
              ? body.error.message
              : "Could not save project.",
          variant: "error",
        });
        return;
      }

      notify({
        title: initialProject ? "Project updated" : "Project created",
        variant: "success",
      });
      router.push("/admin/projects");
      router.refresh();
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form className="mx-auto max-w-4xl space-y-6" onSubmit={handleSubmit}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-[#E2E5E0] bg-white px-3 text-xs font-medium text-[#171A17] hover:bg-[#F3F5F2]"
            href="/admin/projects"
          >
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Back</span>
          </Link>
          <h1 className="text-xl font-semibold text-[#171A17]">
            {initialProject ? `Edit ${initialProject.title}` : "New Project"}
          </h1>
        </div>

        <button
          className="inline-flex min-h-10 items-center gap-2 rounded-md bg-[#25372D] px-4 text-sm font-medium text-white hover:bg-[#1B2921] disabled:opacity-60"
          disabled={isSaving}
          type="submit"
        >
          {isSaving ? (
            <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
          ) : (
            <Save aria-hidden="true" className="h-4 w-4" />
          )}
          <span>{isSaving ? "Saving…" : "Save Project"}</span>
        </button>
      </div>

      <div className="grid gap-4 rounded-md border border-[#E2E5E0] bg-white p-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-[#171A17]" htmlFor="proj-title">
            Project Title
          </label>
          <input
            className="mt-1 min-h-10 w-full rounded-md border border-[#E2E5E0] px-3 text-sm text-[#171A17] outline-none focus:border-[#25372D]"
            id="proj-title"
            onChange={(e) => {
              setTitle(e.target.value);
              if (!initialProject && !slug) {
                setSlug(slugifyCmsText(e.target.value));
              }
            }}
            required
            type="text"
            value={title}
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#171A17]" htmlFor="proj-slug">
            Slug
          </label>
          <input
            className="mt-1 min-h-10 w-full rounded-md border border-[#E2E5E0] px-3 font-mono text-xs text-[#171A17]"
            id="proj-slug"
            onChange={(e) => setSlug(e.target.value)}
            type="text"
            value={slug}
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#171A17]" htmlFor="proj-cat">
            Category
          </label>
          <select
            className="mt-1 min-h-10 w-full rounded-md border border-[#E2E5E0] bg-white px-3 text-sm text-[#171A17]"
            id="proj-cat"
            onChange={(e) => setCategory(e.target.value)}
            value={category}
          >
            <option value="Web Platforms">Web Platforms</option>
            <option value="AI & Analytics">AI &amp; Analytics</option>
            <option value="Systems">Systems</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#171A17]" htmlFor="proj-status">
            Status
          </label>
          <select
            className="mt-1 min-h-10 w-full rounded-md border border-[#E2E5E0] bg-white px-3 text-sm text-[#171A17]"
            id="proj-status"
            onChange={(e) => setStatus(e.target.value as ProjectStatus)}
            value={status}
          >
            <option value="published">Published</option>
            <option value="draft">Draft</option>
            <option value="archived">Archived</option>
          </select>
        </div>

        <div className="flex items-center gap-2.5 pt-5">
          <input
            checked={featured}
            className="h-4 w-4 rounded border-[#E2E5E0]"
            id="proj-featured"
            onChange={(e) => setFeatured(e.target.checked)}
            type="checkbox"
          />
          <label className="text-sm font-medium text-[#171A17]" htmlFor="proj-featured">
            Feature on Selected Work homepage
          </label>
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-[#171A17]" htmlFor="proj-status-label">
            Status Label
          </label>
          <input
            className="mt-1 min-h-10 w-full rounded-md border border-[#E2E5E0] px-3 text-sm text-[#171A17]"
            id="proj-status-label"
            onChange={(e) => setStatusLabel(e.target.value)}
            type="text"
            value={statusLabel}
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-[#171A17]" htmlFor="proj-tagline">
            Tagline
          </label>
          <input
            className="mt-1 min-h-10 w-full rounded-md border border-[#E2E5E0] px-3 text-sm text-[#171A17]"
            id="proj-tagline"
            onChange={(e) => setTagline(e.target.value)}
            type="text"
            value={tagline}
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#171A17]" htmlFor="proj-role">
            Role
          </label>
          <input
            className="mt-1 min-h-10 w-full rounded-md border border-[#E2E5E0] px-3 text-sm text-[#171A17]"
            id="proj-role"
            onChange={(e) => setRole(e.target.value)}
            type="text"
            value={role}
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#171A17]" htmlFor="proj-time">
            Timeframe / Label
          </label>
          <input
            className="mt-1 min-h-10 w-full rounded-md border border-[#E2E5E0] px-3 text-sm text-[#171A17]"
            id="proj-time"
            onChange={(e) => setTimeframe(e.target.value)}
            type="text"
            value={timeframe}
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-[#171A17]" htmlFor="proj-img">
            Preview Image URL / Path
          </label>
          <div className="mt-1 flex gap-2">
            <input
              className="min-h-10 flex-1 rounded-md border border-[#E2E5E0] px-3 font-mono text-xs text-[#171A17]"
              id="proj-img"
              onChange={(e) => setPreviewImage(e.target.value)}
              placeholder="/images/projects/... or /api/media/..."
              type="text"
              value={previewImage}
            />
            <button
              className="inline-flex min-h-10 items-center rounded-md border border-[#E2E5E0] bg-[#F7F8F6] px-3 text-xs font-medium text-[#171A17] hover:bg-[#EEF1EC]"
              onClick={() => setPickerOpen(true)}
              type="button"
            >
              Choose media
            </button>
          </div>
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-[#171A17]" htmlFor="proj-summary">
            Case Study Summary
          </label>
          <textarea
            className="mt-1 w-full rounded-md border border-[#E2E5E0] p-3 text-sm text-[#171A17]"
            id="proj-summary"
            onChange={(e) => setSummary(e.target.value)}
            rows={3}
            value={summary}
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-[#171A17]" htmlFor="proj-problem">
            Problem Statement
          </label>
          <textarea
            className="mt-1 w-full rounded-md border border-[#E2E5E0] p-3 text-sm text-[#171A17]"
            id="proj-problem"
            onChange={(e) => setProblemStatement(e.target.value)}
            rows={2}
            value={problemStatement}
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-[#171A17]" htmlFor="proj-approach">
            Architecture &amp; Engineering Approach
          </label>
          <textarea
            className="mt-1 w-full rounded-md border border-[#E2E5E0] p-3 text-sm text-[#171A17]"
            id="proj-approach"
            onChange={(e) => setApproach(e.target.value)}
            rows={3}
            value={approach}
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#171A17]" htmlFor="proj-highlights">
            Highlights (one per line)
          </label>
          <textarea
            className="mt-1 w-full rounded-md border border-[#E2E5E0] p-3 text-xs text-[#171A17]"
            id="proj-highlights"
            onChange={(e) => setHighlightsText(e.target.value)}
            rows={4}
            value={highlightsText}
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#171A17]" htmlFor="proj-stack">
            Tech Stack (comma-separated)
          </label>
          <textarea
            className="mt-1 w-full rounded-md border border-[#E2E5E0] p-3 text-xs text-[#171A17]"
            id="proj-stack"
            onChange={(e) => setStackText(e.target.value)}
            rows={4}
            value={stackText}
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#171A17]" htmlFor="proj-outcome">
            Outcome Note
          </label>
          <input
            className="mt-1 min-h-10 w-full rounded-md border border-[#E2E5E0] px-3 text-sm text-[#171A17]"
            id="proj-outcome"
            onChange={(e) => setOutcomeNote(e.target.value)}
            type="text"
            value={outcomeNote}
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#171A17]" htmlFor="proj-avail">
            Availability / Status Note
          </label>
          <input
            className="mt-1 min-h-10 w-full rounded-md border border-[#E2E5E0] px-3 text-sm text-[#171A17]"
            id="proj-avail"
            onChange={(e) => setAvailabilityNote(e.target.value)}
            type="text"
            value={availabilityNote}
          />
        </div>
      </div>

      <MediaPickerDialog
        imagesOnly
        onClose={() => setPickerOpen(false)}
        onSelect={(media) => {
          setPreviewImage(buildPublicMediaUrl(media.key));
          if (!previewAlt) setPreviewAlt(media.altText || media.filename);
        }}
        open={pickerOpen}
        title="Select project preview image"
      />
    </form>
  );
}
