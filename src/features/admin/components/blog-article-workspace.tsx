"use client";

import {
  AlertCircle,
  Archive,
  ArrowLeft,
  Check,
  ChevronDown,
  CopyPlus,
  Eye,
  Globe,
  Image as ImageIcon,
  Loader2,
  Maximize2,
  Minimize2,
  MoreVertical,
  RotateCcw,
  Save,
  SlidersHorizontal,
  Trash2,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { EMPTY_TIPTAP_DOC } from "@/lib/cms/document";
import { buildPublicMediaUrl, slugifyCmsText } from "@/lib/cms/slug";
import {
  ARTICLE_CATEGORIES,
  type CmsArticleRecord,
  type TiptapDoc,
} from "@/lib/cms/types";
import { BlogRichEditor } from "./blog-rich-editor";
import { ConfirmDialog } from "./confirm-dialog";
import { ContentStatusBadge } from "./content-status-badge";
import { MediaPickerDialog } from "./media-picker-dialog";
import { useStudioFocus } from "./studio-focus-context";
import { useStudioToast } from "./studio-toast";

type SaveState = "saved" | "dirty" | "saving" | "error" | "conflict";

type DraftPayload = {
  title: string;
  slug: string;
  subtitle: string;
  excerpt: string;
  category: string;
  tags: string[];
  contentJson: TiptapDoc;
  coverMediaKey: string | null;
  coverMediaAlt: string;
  seoTitle: string;
  seoDescription: string;
  ogImageKey: string | null;
  canonicalUrl: string;
};

type SettingsSectionKey = "publishing" | "media" | "seo";

function syncAutoHeight(el: HTMLTextAreaElement | null) {
  if (!el) return;
  el.style.height = "auto";
  el.style.height = `${el.scrollHeight}px`;
}

/**
 * Unified editorial writing workspace with auto-expanding title/subtitle, restrained cover controls,
 * distraction-free Focus Mode, reliable debounced autosave, and collapsible Publishing & SEO drawer.
 */
export function BlogArticleWorkspace({
  initialArticle,
}: Readonly<{
  initialArticle: CmsArticleRecord | null;
}>) {
  const router = useRouter();
  const { notify } = useStudioToast();
  const { focusMode, setFocusMode } = useStudioFocus();

  const [articleId, setArticleId] = useState<string | null>(initialArticle?.id ?? null);
  const [revision, setRevision] = useState<number>(initialArticle?.revision ?? 1);
  const [status, setStatus] = useState(initialArticle?.status ?? "draft");
  const [publishedAt, setPublishedAt] = useState<string | null>(
    initialArticle?.publishedAt ?? null,
  );
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(
    initialArticle?.updatedAt ?? null,
  );

  const [title, setTitle] = useState(initialArticle?.title ?? "");
  const [slug, setSlug] = useState(initialArticle?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(initialArticle));
  const [subtitle, setSubtitle] = useState(initialArticle?.subtitle ?? "");
  const [excerpt, setExcerpt] = useState(initialArticle?.excerpt ?? "");
  const [category, setCategory] = useState(
    initialArticle?.category ?? ARTICLE_CATEGORIES[0],
  );
  const [tagsText, setTagsText] = useState(
    (initialArticle?.tags ?? []).join(", "),
  );
  const [contentJson, setContentJson] = useState<TiptapDoc>(
    initialArticle?.contentJson ?? EMPTY_TIPTAP_DOC,
  );
  const [coverMediaKey, setCoverMediaKey] = useState<string | null>(
    initialArticle?.coverMediaKey ?? null,
  );
  const [coverMediaAlt, setCoverMediaAlt] = useState(
    initialArticle?.coverMediaAlt ?? "",
  );
  const [seoTitle, setSeoTitle] = useState(initialArticle?.seoTitle ?? "");
  const [seoDescription, setSeoDescription] = useState(
    initialArticle?.seoDescription ?? "",
  );
  const [ogImageKey, setOgImageKey] = useState<string | null>(
    initialArticle?.ogImageKey ?? null,
  );
  const [canonicalUrl, setCanonicalUrl] = useState(
    initialArticle?.canonicalUrl ?? "",
  );

  const [saveState, setSaveState] = useState<SaveState>(
    initialArticle ? "saved" : "dirty",
  );
  const [saveErrorText, setSaveErrorText] = useState<string | null>(null);
  const [isPublishing, setIsPublishing] = useState(false);

  // Collapsed by default on every viewport for maximum distraction-free writing space
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [openAccordionSections, setOpenAccordionSections] = useState<
    Record<SettingsSectionKey, boolean>
  >({
    publishing: true,
    media: true,
    seo: false,
  });

  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [pickerTarget, setPickerTarget] = useState<"cover" | "og" | null>(null);

  const saveInFlightRef = useRef(false);
  const pendingResaveRef = useRef(false);
  const revisionRef = useRef(revision);
  const autosaveTimerRef = useRef<number | null>(null);
  const moreMenuRef = useRef<HTMLDivElement>(null);
  const titleTextareaRef = useRef<HTMLTextAreaElement>(null);
  const subtitleTextareaRef = useRef<HTMLTextAreaElement>(null);

  const currentPayload: DraftPayload = {
    title,
    slug,
    subtitle,
    excerpt,
    category,
    tags: tagsText
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t.length > 0),
    contentJson,
    coverMediaKey,
    coverMediaAlt,
    seoTitle,
    seoDescription,
    ogImageKey,
    canonicalUrl,
  };

  useEffect(() => {
    return () => {
      setFocusMode(false);
    };
  }, [setFocusMode]);

  useLayoutEffect(() => {
    syncAutoHeight(titleTextareaRef.current);
  }, [title, settingsOpen, focusMode]);

  useLayoutEffect(() => {
    syncAutoHeight(subtitleTextareaRef.current);
  }, [subtitle, settingsOpen, focusMode]);

  useEffect(() => {
    const syncBoth = () => {
      syncAutoHeight(titleTextareaRef.current);
      syncAutoHeight(subtitleTextareaRef.current);
    };
    window.addEventListener("resize", syncBoth);
    return () => window.removeEventListener("resize", syncBoth);
  }, []);

  useEffect(() => {
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      if (saveState === "dirty" || saveState === "saving") {
        event.preventDefault();
        event.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [saveState]);

  useEffect(() => {
    if (!moreMenuOpen) {
      return;
    }
    const onPointerDown = (event: PointerEvent) => {
      if (
        moreMenuRef.current &&
        event.target instanceof Node &&
        !moreMenuRef.current.contains(event.target)
      ) {
        setMoreMenuOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMoreMenuOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [moreMenuOpen]);

  useEffect(() => {
    if (!settingsOpen || focusMode) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && pickerTarget === null && !deleteDialogOpen) {
        setSettingsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [deleteDialogOpen, focusMode, pickerTarget, settingsOpen]);

  const markDirty = useCallback(() => {
    setSaveState((prev) => (prev === "saving" ? prev : "dirty"));
    setSaveErrorText(null);
  }, []);

  const persistDraft = async (
    isAutosave: boolean,
    explicitPayload: DraftPayload = currentPayload,
  ): Promise<CmsArticleRecord | null> => {
    if (autosaveTimerRef.current !== null) {
      window.clearTimeout(autosaveTimerRef.current);
      autosaveTimerRef.current = null;
    }

    if (saveInFlightRef.current) {
      pendingResaveRef.current = true;
      return null;
    }

    saveInFlightRef.current = true;
    setSaveState("saving");
    setSaveErrorText(null);

    try {
      let res: Response;
      if (!articleId) {
        res = await fetch("/api/admin/articles", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...explicitPayload,
            title: explicitPayload.title.trim() || "Untitled Article",
            slug: explicitPayload.slug.trim() || undefined,
          }),
        });
      } else {
        res = await fetch(`/api/admin/articles/${articleId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...explicitPayload,
            slug: explicitPayload.slug.trim() || undefined,
            expectedRevision: revisionRef.current,
            isAutosave,
          }),
        });
      }

      const body = (await res.json().catch(() => null)) as
        | { success: true; data: { article: CmsArticleRecord } }
        | { success: false; error?: { code?: string; message?: string } }
        | null;

      if (!res.ok || !body || !body.success) {
        if (res.status === 409) {
          setSaveState("conflict");
        } else {
          setSaveState("error");
        }
        const errMsg =
          body && !body.success && body.error?.message
            ? body.error.message
            : "Failed to save article draft.";
        setSaveErrorText(errMsg);
        if (!isAutosave) {
          notify({ title: "Save failed", description: errMsg, variant: "error" });
        }
        return null;
      }

      const saved = body.data.article;
      setArticleId(saved.id);
      revisionRef.current = saved.revision;
      setRevision(saved.revision);
      setStatus(saved.status);
      setPublishedAt(saved.publishedAt);
      setSlug(saved.slug);
      setSlugTouched(true);
      setLastSavedAt(saved.updatedAt);
      setSaveState("saved");

      if (!articleId) {
        window.history.replaceState(null, "", `/admin/blog/${saved.id}/edit`);
      }

      if (!isAutosave) {
        notify({
          title: "Draft saved",
          description: `Revision ${saved.revision} stored cleanly.`,
          variant: "success",
        });
      }

      return saved;
    } catch {
      setSaveState("error");
      setSaveErrorText("Network error while saving draft.");
      return null;
    } finally {
      saveInFlightRef.current = false;
      if (pendingResaveRef.current) {
        pendingResaveRef.current = false;
        setSaveState("dirty");
      }
    }
  };

  // Keyboard Ctrl+S / Cmd+S saves without reloading browser tab
  useEffect(() => {
    const handleShortcutSave = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") {
        event.preventDefault();
        void persistDraft(false);
      }
    };
    window.addEventListener("keydown", handleShortcutSave);
    return () => window.removeEventListener("keydown", handleShortcutSave);
  });

  // Debounced autosave (1500ms) once user starts authoring
  useEffect(() => {
    if (saveState !== "dirty") {
      return;
    }
    if (!articleId && !title.trim() && !subtitle.trim()) {
      return;
    }

    const timer = window.setTimeout(() => {
      autosaveTimerRef.current = null;
      void persistDraft(true, {
        title,
        slug,
        subtitle,
        excerpt,
        category,
        tags: tagsText
          .split(",")
          .map((t) => t.trim())
          .filter((t) => t.length > 0),
        contentJson,
        coverMediaKey,
        coverMediaAlt,
        seoTitle,
        seoDescription,
        ogImageKey,
        canonicalUrl,
      });
    }, 1500);
    autosaveTimerRef.current = timer;
    return () => {
      window.clearTimeout(timer);
      if (autosaveTimerRef.current === timer) {
        autosaveTimerRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    articleId,
    revision,
    saveState,
    title,
    slug,
    subtitle,
    excerpt,
    category,
    tagsText,
    contentJson,
    coverMediaKey,
    coverMediaAlt,
    seoTitle,
    seoDescription,
    ogImageKey,
    canonicalUrl,
  ]);

  const handleOpenPreview = async () => {
    setMoreMenuOpen(false);
    let targetId = articleId;
    if (!targetId || saveState === "dirty" || saveState === "error") {
      const saved = await persistDraft(false);
      if (!saved) return;
      targetId = saved.id;
    }
    router.push(`/admin/blog/${targetId}/preview`);
  };

  const handleTransitionStatus = async (
    nextStatus: "published" | "draft" | "archived",
  ) => {
    if (autosaveTimerRef.current !== null) {
      window.clearTimeout(autosaveTimerRef.current);
      autosaveTimerRef.current = null;
    }
    setIsPublishing(true);
    try {
      let targetId = articleId;
      if (!targetId || saveState === "dirty" || saveState === "error") {
        const saved = await persistDraft(false);
        if (!saved) return;
        targetId = saved.id;
      }

      const res = await fetch(`/api/admin/articles/${targetId}/status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      const body = (await res.json().catch(() => null)) as
        | { success: true; data: { article: CmsArticleRecord } }
        | { success: false; error?: { message?: string } }
        | null;

      if (!res.ok || !body || !body.success) {
        const msg =
          body && !body.success && body.error?.message
            ? body.error.message
            : "Could not change publication status.";
        notify({ title: "Status update failed", description: msg, variant: "error" });
        return;
      }

      const updated = body.data.article;
      setStatus(updated.status);
      revisionRef.current = updated.revision;
      setRevision(updated.revision);
      setPublishedAt(updated.publishedAt);
      setLastSavedAt(updated.updatedAt);
      setSaveState("saved");

      notify({
        title:
          nextStatus === "published"
            ? "Article published"
            : nextStatus === "draft"
              ? "Article unpublished to Draft"
              : "Article archived",
        description:
          nextStatus === "published"
            ? `Now live at /blog/${updated.slug}`
            : undefined,
        variant: "success",
      });
      router.refresh();
    } finally {
      setIsPublishing(false);
      setMoreMenuOpen(false);
    }
  };

  const handleDuplicate = async () => {
    if (!articleId) return;
    setMoreMenuOpen(false);
    const res = await fetch(`/api/admin/articles/${articleId}/duplicate`, {
      method: "POST",
    });
    const body = (await res.json()) as
      | { success: true; data: { article: CmsArticleRecord } }
      | { success: false; error?: { message?: string } };
    if (!res.ok || !body.success) {
      notify({
        title: "Duplicate failed",
        description: body.success ? "Error" : (body.error?.message ?? "Error"),
        variant: "error",
      });
      return;
    }
    notify({ title: "Article duplicated", variant: "success" });
    router.push(`/admin/blog/${body.data.article.id}/edit`);
  };

  const handleDelete = async () => {
    if (!articleId) {
      router.push("/admin/blog");
      return;
    }
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/admin/articles/${articleId}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        notify({ title: "Failed to delete article", variant: "error" });
        return;
      }
      notify({ title: "Article deleted", variant: "success" });
      router.push("/admin/blog");
      router.refresh();
    } finally {
      setIsDeleting(false);
      setDeleteDialogOpen(false);
    }
  };

  const toggleAccordionSection = (section: SettingsSectionKey) => {
    setOpenAccordionSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const coverUrl = coverMediaKey ? buildPublicMediaUrl(coverMediaKey) : null;
  const ogUrl = ogImageKey ? buildPublicMediaUrl(ogImageKey) : null;
  const showSettingsPanel = settingsOpen && !focusMode;

  const unifiedDocumentHeader = (
    <header className="space-y-4">
      {/* Restrained Editorial Cover Control */}
      {coverUrl ? (
        <figure className="space-y-2.5 pb-2">
          <div className="group relative aspect-[21/9] max-h-[340px] w-full overflow-hidden rounded-md border border-[#ECEEE9] bg-[#EEF1EC]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt={coverMediaAlt || title || "Article cover image"}
              className="h-full w-full object-cover"
              src={coverUrl}
            />
            <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-md border border-[#E2E5E0] bg-white/95 p-1 shadow-xs backdrop-blur-xs">
              <button
                className="inline-flex h-7 items-center rounded px-2 text-xs font-medium text-[#171A17] hover:bg-[#EEF1EC]"
                onClick={() => setPickerTarget("cover")}
                type="button"
              >
                Replace cover
              </button>
              <button
                aria-label="Remove cover image"
                className="inline-flex h-7 items-center rounded px-2 text-xs font-medium text-red-700 hover:bg-red-50"
                onClick={() => {
                  setCoverMediaKey(null);
                  setCoverMediaAlt("");
                  markDirty();
                }}
                type="button"
              >
                Remove
              </button>
            </div>
          </div>
          <input
            aria-label="Cover image alt text"
            className="w-full border-b border-transparent bg-transparent py-1 text-xs text-[#545954] transition-colors placeholder:text-[#9CA19C] focus:border-[#D3D8D0] focus:outline-none"
            onChange={(e) => {
              setCoverMediaAlt(e.target.value);
              markDirty();
            }}
            placeholder="Write alternative text for cover image…"
            type="text"
            value={coverMediaAlt}
          />
        </figure>
      ) : (
        <div className="flex items-center">
          <button
            className="inline-flex min-h-8 items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-[#6B706B] transition-colors hover:bg-[#F3F5F2] hover:text-[#171A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25372D]"
            onClick={() => setPickerTarget("cover")}
            type="button"
          >
            <ImageIcon aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Add cover image</span>
          </button>
        </div>
      )}

      {/* Expressive Auto-Expanding Borderless Title & Subtitle */}
      <div className="space-y-2">
        <label className="sr-only" htmlFor="article-title-input">
          Article title
        </label>
        <textarea
          className="block w-full resize-none overflow-hidden border-0 bg-transparent p-0 font-display text-[1.75rem] font-bold leading-[1.16] tracking-[-0.025em] text-[#171A17] placeholder:text-[#B4B9B3] focus:outline-none focus-visible:ring-0 sm:text-[2.25rem] md:text-[2.55rem]"
          id="article-title-input"
          onChange={(e) => {
            const nextTitle = e.target.value.replace(/\r?\n/g, " ");
            setTitle(nextTitle);
            if (!slugTouched) {
              setSlug(slugifyCmsText(nextTitle));
            }
            markDirty();
            syncAutoHeight(e.currentTarget);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              subtitleTextareaRef.current?.focus();
            }
          }}
          placeholder="Article title"
          ref={titleTextareaRef}
          rows={1}
          value={title}
        />

        <label className="sr-only" htmlFor="article-subtitle-input">
          Article subtitle
        </label>
        <textarea
          className="block w-full resize-none overflow-hidden border-0 bg-transparent p-0 font-serif text-[1.0625rem] leading-[1.55] text-[#545954] placeholder:text-[#B4B9B3] focus:outline-none focus-visible:ring-0 sm:text-[1.2rem]"
          id="article-subtitle-input"
          onChange={(e) => {
            setSubtitle(e.target.value);
            markDirty();
            syncAutoHeight(e.currentTarget);
          }}
          placeholder="Add an editorial deck or subtitle…"
          ref={subtitleTextareaRef}
          rows={1}
          value={subtitle}
        />
      </div>
    </header>
  );

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col bg-[#F7F8F6]">
      {/* Compact Single-Row Sticky Editor Action Bar */}
      <div
        className={`sticky z-30 h-[3.25rem] border-b border-[#E2E5E0] bg-white/95 px-3 backdrop-blur-xs transition-[top] sm:px-6 ${
          focusMode ? "top-0" : "top-14"
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            {focusMode ? (
              <button
                aria-label="Exit focus mode"
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#E2E5E0] bg-white px-2.5 text-xs font-medium text-[#171A17] hover:bg-[#F3F5F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25372D]"
                onClick={() => setFocusMode(false)}
                type="button"
              >
                <Minimize2 aria-hidden="true" className="h-3.5 w-3.5" />
                <span>Exit focus</span>
              </button>
            ) : (
              <Link
                aria-label="Back to Blog Posts"
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#E2E5E0] bg-white px-2 text-xs font-medium text-[#171A17] hover:bg-[#F3F5F2] sm:px-2.5"
                href="/admin/blog"
              >
                <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
                <span className="hidden md:inline">Blog Posts</span>
              </Link>
            )}

            <div className="flex min-w-0 items-center gap-2">
              <p className="hidden max-w-[140px] truncate text-xs font-semibold text-[#171A17] sm:block md:max-w-[220px]">
                {title.trim() || "Untitled Article"}
              </p>
              <ContentStatusBadge status={status} />

              <div className="hidden items-center font-mono text-[11px] text-[#545954] md:flex">
                {saveState === "saving" ? (
                  <span className="inline-flex items-center gap-1 text-[#25372D]">
                    <Loader2 aria-hidden="true" className="h-3 w-3 animate-spin" />
                    <span>Saving…</span>
                  </span>
                ) : saveState === "saved" ? (
                  <span className="inline-flex items-center gap-1 text-emerald-700">
                    <Check aria-hidden="true" className="h-3 w-3" />
                    <span>
                      Saved
                      {lastSavedAt
                        ? ` · ${new Date(lastSavedAt).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}`
                        : ""}
                    </span>
                  </span>
                ) : saveState === "dirty" ? (
                  <span className="text-amber-700">Unsaved</span>
                ) : (
                  <button
                    className="inline-flex items-center gap-1 text-red-700 underline"
                    onClick={() => void persistDraft(false)}
                    type="button"
                  >
                    <RotateCcw aria-hidden="true" className="h-3 w-3" />
                    <span>Retry save</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              aria-label="Save draft"
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#E2E5E0] bg-white px-2.5 text-xs font-medium text-[#171A17] hover:bg-[#F3F5F2] disabled:opacity-60"
              disabled={saveState === "saving"}
              onClick={() => void persistDraft(false)}
              title="Save draft (Ctrl+S)"
              type="button"
            >
              <Save aria-hidden="true" className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Save draft</span>
            </button>

            <button
              aria-label="Preview article"
              className="hidden h-8 items-center gap-1.5 rounded-md border border-[#E2E5E0] bg-white px-2.5 text-xs font-medium text-[#171A17] hover:bg-[#F3F5F2] sm:inline-flex"
              disabled={isPublishing}
              onClick={() => void handleOpenPreview()}
              type="button"
            >
              <Eye aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Preview</span>
            </button>

            <button
              className="inline-flex h-8 items-center gap-1.5 rounded-md bg-[#25372D] px-3 text-xs font-medium text-white hover:bg-[#1B2921] disabled:opacity-60"
              disabled={isPublishing}
              onClick={() => void handleTransitionStatus("published")}
              type="button"
            >
              {isPublishing ? (
                <Loader2 aria-hidden="true" className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Globe aria-hidden="true" className="h-3.5 w-3.5" />
              )}
              <span>{status === "published" ? "Update Live" : "Publish"}</span>
            </button>

            {!focusMode ? (
              <button
                aria-label="Focus writing mode"
                aria-pressed={focusMode}
                className="hidden h-8 items-center justify-center rounded-md border border-[#E2E5E0] bg-white px-2 text-xs font-medium text-[#171A17] hover:bg-[#F3F5F2] md:inline-flex"
                onClick={() => setFocusMode(true)}
                title="Focus mode"
                type="button"
              >
                <Maximize2 aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
            ) : null}

            {!focusMode ? (
              <button
                aria-expanded={settingsOpen}
                aria-label={settingsOpen ? "Close publishing settings" : "Open publishing settings"}
                className={`inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium transition-colors ${
                  settingsOpen
                    ? "border-[#25372D] bg-[#25372D] text-white"
                    : "border-[#E2E5E0] bg-white text-[#171A17] hover:bg-[#F3F5F2]"
                }`}
                onClick={() => setSettingsOpen((prev) => !prev)}
                title="Publishing & SEO settings"
                type="button"
              >
                <SlidersHorizontal aria-hidden="true" className="h-3.5 w-3.5" />
                <span className="hidden lg:inline">Settings</span>
              </button>
            ) : null}

            <div className="relative" ref={moreMenuRef}>
              <button
                aria-expanded={moreMenuOpen}
                aria-haspopup="menu"
                aria-label="More article actions"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E2E5E0] bg-white text-[#171A17] hover:bg-[#F3F5F2]"
                onClick={() => setMoreMenuOpen((prev) => !prev)}
                type="button"
              >
                <MoreVertical aria-hidden="true" className="h-4 w-4" />
              </button>

              {moreMenuOpen ? (
                <div
                  aria-label="Article actions"
                  className="absolute right-0 mt-1.5 w-52 rounded-lg border border-[#E2E5E0] bg-white p-1.5 shadow-xl"
                  role="menu"
                >
                  <button
                    className="flex min-h-9 w-full items-center gap-2 rounded px-2.5 text-left text-xs font-medium text-[#171A17] hover:bg-[#F3F5F2] sm:hidden"
                    onClick={() => void handleOpenPreview()}
                    role="menuitem"
                    type="button"
                  >
                    <Eye aria-hidden="true" className="h-3.5 w-3.5 text-[#545954]" />
                    <span>Preview article</span>
                  </button>

                  <button
                    className="flex min-h-9 w-full items-center gap-2 rounded px-2.5 text-left text-xs font-medium text-[#171A17] hover:bg-[#F3F5F2] md:hidden"
                    onClick={() => {
                      setMoreMenuOpen(false);
                      setFocusMode(!focusMode);
                    }}
                    role="menuitem"
                    type="button"
                  >
                    {focusMode ? (
                      <Minimize2 aria-hidden="true" className="h-3.5 w-3.5 text-[#545954]" />
                    ) : (
                      <Maximize2 aria-hidden="true" className="h-3.5 w-3.5 text-[#545954]" />
                    )}
                    <span>{focusMode ? "Exit focus mode" : "Focus writing mode"}</span>
                  </button>

                  {status === "published" ? (
                    <Link
                      className="flex min-h-9 items-center gap-2 rounded px-2.5 text-xs font-medium text-[#171A17] hover:bg-[#F3F5F2]"
                      href={`/blog/${slug}`}
                      role="menuitem"
                      target="_blank"
                    >
                      <Globe aria-hidden="true" className="h-3.5 w-3.5 text-[#545954]" />
                      <span>Open live article</span>
                    </Link>
                  ) : null}

                  {status === "published" ? (
                    <button
                      className="flex min-h-9 w-full items-center gap-2 rounded px-2.5 text-left text-xs font-medium text-[#171A17] hover:bg-[#F3F5F2]"
                      onClick={() => void handleTransitionStatus("draft")}
                      role="menuitem"
                      type="button"
                    >
                      <RotateCcw aria-hidden="true" className="h-3.5 w-3.5 text-[#545954]" />
                      <span>Unpublish to draft</span>
                    </button>
                  ) : null}

                  {status !== "archived" && articleId ? (
                    <button
                      className="flex min-h-9 w-full items-center gap-2 rounded px-2.5 text-left text-xs font-medium text-[#171A17] hover:bg-[#F3F5F2]"
                      onClick={() => void handleTransitionStatus("archived")}
                      role="menuitem"
                      type="button"
                    >
                      <Archive aria-hidden="true" className="h-3.5 w-3.5 text-[#545954]" />
                      <span>Archive article</span>
                    </button>
                  ) : null}

                  {articleId ? (
                    <button
                      className="flex min-h-9 w-full items-center gap-2 rounded px-2.5 text-left text-xs font-medium text-[#171A17] hover:bg-[#F3F5F2]"
                      onClick={() => void handleDuplicate()}
                      role="menuitem"
                      type="button"
                    >
                      <CopyPlus aria-hidden="true" className="h-3.5 w-3.5 text-[#545954]" />
                      <span>Duplicate</span>
                    </button>
                  ) : null}

                  <button
                    className="mt-1 flex min-h-9 w-full items-center gap-2 rounded border-t border-[#E2E5E0] px-2.5 pt-1 text-left text-xs font-medium text-red-700 hover:bg-red-50"
                    onClick={() => {
                      setMoreMenuOpen(false);
                      setDeleteDialogOpen(true);
                    }}
                    role="menuitem"
                    type="button"
                  >
                    <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>Delete article</span>
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      {saveErrorText ? (
        <div
          className="border-b border-red-200 bg-red-50 px-4 py-2 text-xs text-red-900 sm:px-6"
          role="alert"
        >
          <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2">
              <AlertCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
              <span>{saveErrorText}</span>
            </span>
            {saveState === "conflict" ? (
              <button
                className="rounded border border-red-300 bg-white px-2.5 py-1 font-medium text-red-800 hover:bg-red-100"
                onClick={() => window.location.reload()}
                type="button"
              >
                Reload latest
              </button>
            ) : (
              <button
                className="rounded border border-red-300 bg-white px-2.5 py-1 font-medium text-red-800 hover:bg-red-100"
                onClick={() => void persistDraft(false)}
                type="button"
              >
                Retry save
              </button>
            )}
          </div>
        </div>
      ) : null}

      {/* Unified Editorial Writing Workspace */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 items-start gap-6 px-0 py-0 sm:px-6 sm:py-6 lg:px-8">
        {/* Single Cohesive Document Sheet (720-850px optimal writing width) */}
        <article className="mx-auto min-w-0 w-full max-w-[840px] flex-1 bg-white sm:rounded-lg sm:border sm:border-[#E6E8E4] sm:shadow-2xs">
          <BlogRichEditor
            contentJson={contentJson}
            documentHeader={unifiedDocumentHeader}
            focusMode={focusMode}
            onChange={(nextDoc) => {
              setContentJson(nextDoc);
              markDirty();
            }}
          />
        </article>

        {/* Collapsible Publishing & SEO Drawer (Docked on xl+, Slide-Over on < xl) */}
        {showSettingsPanel ? (
          <>
            <div
              aria-hidden="true"
              className="fixed inset-0 z-40 bg-black/35 backdrop-blur-[1px] xl:hidden"
              onClick={() => setSettingsOpen(false)}
            />
            <aside
              aria-label="Publishing and SEO settings"
              className="fixed inset-y-0 right-0 z-50 w-full max-w-sm overflow-y-auto border-l border-[#E2E5E0] bg-white p-5 shadow-2xl xl:sticky xl:top-[7.75rem] xl:z-auto xl:max-h-[calc(100vh-8.5rem)] xl:w-[360px] xl:max-w-none xl:shrink-0 xl:self-start xl:rounded-lg xl:border xl:shadow-xs"
            >
              <div className="mb-4 flex items-center justify-between border-b border-[#ECEEE9] pb-3">
                <div>
                  <h2 className="text-sm font-semibold text-[#171A17]">
                    Publishing &amp; SEO
                  </h2>
                  <p className="text-[11px] text-[#6B706B]">
                    Metadata and search preview settings
                  </p>
                </div>
                <button
                  aria-label="Close publishing settings"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#545954] hover:bg-[#F3F5F2] hover:text-[#171A17]"
                  onClick={() => setSettingsOpen(false)}
                  type="button"
                >
                  <X aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>

              <div className="divide-y divide-[#ECEEE9] text-sm">
                {/* Accordion 1: Publishing & Taxonomy */}
                <section className="py-3 first:pt-0">
                  <button
                    aria-expanded={openAccordionSections.publishing}
                    className="flex w-full items-center justify-between py-1 text-left"
                    onClick={() => toggleAccordionSection("publishing")}
                    type="button"
                  >
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#545954]">
                      Publishing &amp; Taxonomy
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 text-[#6B706B] transition-transform ${
                        openAccordionSections.publishing ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {openAccordionSections.publishing ? (
                    <div className="mt-3 space-y-4">
                      <div>
                        <div className="flex items-center justify-between">
                          <label
                            className="block text-xs font-medium text-[#171A17]"
                            htmlFor="article-slug-input"
                          >
                            URL Slug
                          </label>
                          <button
                            className="text-[11px] font-medium text-[#25372D] underline-offset-2 hover:underline"
                            onClick={() => {
                              setSlug(slugifyCmsText(title));
                              setSlugTouched(true);
                              markDirty();
                            }}
                            type="button"
                          >
                            Generate from title
                          </button>
                        </div>
                        <input
                          className="mt-1 min-h-9 w-full rounded-md border border-[#E2E5E0] bg-[#FAFBF9] px-3 font-mono text-xs text-[#171A17] outline-none focus:border-[#25372D] focus:bg-white"
                          id="article-slug-input"
                          onChange={(e) => {
                            setSlugTouched(true);
                            setSlug(e.target.value.toLowerCase().replace(/\s+/g, "-"));
                            markDirty();
                          }}
                          placeholder="my-article-slug"
                          type="text"
                          value={slug}
                        />
                        <p className="mt-1 font-mono text-[11px] text-[#545954]">
                          /blog/{slug || "untitled"}
                        </p>
                      </div>

                      <div>
                        <label
                          className="block text-xs font-medium text-[#171A17]"
                          htmlFor="article-category-select"
                        >
                          Category
                        </label>
                        <select
                          className="mt-1 min-h-9 w-full rounded-md border border-[#E2E5E0] bg-white px-3 text-xs text-[#171A17] outline-none focus:border-[#25372D]"
                          id="article-category-select"
                          onChange={(e) => {
                            setCategory(e.target.value);
                            markDirty();
                          }}
                          value={category}
                        >
                          {ARTICLE_CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          className="block text-xs font-medium text-[#171A17]"
                          htmlFor="article-tags-input"
                        >
                          Tags (comma-separated)
                        </label>
                        <input
                          className="mt-1 min-h-9 w-full rounded-md border border-[#E2E5E0] bg-white px-3 text-xs text-[#171A17] outline-none focus:border-[#25372D]"
                          id="article-tags-input"
                          onChange={(e) => {
                            setTagsText(e.target.value);
                            markDirty();
                          }}
                          placeholder="Next.js, Architecture, Workers"
                          type="text"
                          value={tagsText}
                        />
                      </div>

                      {publishedAt ? (
                        <p className="font-mono text-[11px] text-[#545954]">
                          First published {new Date(publishedAt).toLocaleString()}
                        </p>
                      ) : null}
                    </div>
                  ) : null}
                </section>

                {/* Accordion 2: Summary & Cover Media */}
                <section className="py-3">
                  <button
                    aria-expanded={openAccordionSections.media}
                    className="flex w-full items-center justify-between py-1 text-left"
                    onClick={() => toggleAccordionSection("media")}
                    type="button"
                  >
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#545954]">
                      Summary &amp; Cover
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 text-[#6B706B] transition-transform ${
                        openAccordionSections.media ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {openAccordionSections.media ? (
                    <div className="mt-3 space-y-4">
                      <div>
                        <div className="flex items-center justify-between">
                          <label
                            className="block text-xs font-medium text-[#171A17]"
                            htmlFor="article-excerpt-input"
                          >
                            Editorial Excerpt
                          </label>
                          <span className="font-mono text-[11px] text-[#545954]">
                            {excerpt.length}/500
                          </span>
                        </div>
                        <textarea
                          className="mt-1 w-full rounded-md border border-[#E2E5E0] bg-white p-2.5 text-xs leading-relaxed text-[#171A17] outline-none focus:border-[#25372D]"
                          id="article-excerpt-input"
                          maxLength={500}
                          onChange={(e) => {
                            setExcerpt(e.target.value);
                            markDirty();
                          }}
                          placeholder="Concise summary displayed on Digital Journal cards…"
                          rows={3}
                          value={excerpt}
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#171A17]">
                          Cover Image
                        </label>
                        <div className="mt-1 flex items-center gap-2">
                          <button
                            className="inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-md border border-[#E2E5E0] bg-[#FAFBF9] px-2.5 text-xs font-medium text-[#171A17] hover:bg-[#EEF1EC]"
                            onClick={() => setPickerTarget("cover")}
                            type="button"
                          >
                            <ImageIcon aria-hidden="true" className="h-3.5 w-3.5" />
                            <span>{coverUrl ? "Change cover" : "Select cover"}</span>
                          </button>
                          {coverUrl ? (
                            <button
                              className="inline-flex min-h-9 items-center rounded-md border border-red-200 bg-red-50 px-2.5 text-xs text-red-800"
                              onClick={() => {
                                setCoverMediaKey(null);
                                setCoverMediaAlt("");
                                markDirty();
                              }}
                              type="button"
                            >
                              Clear
                            </button>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  ) : null}
                </section>

                {/* Accordion 3: Search & Social SEO */}
                <section className="py-3">
                  <button
                    aria-expanded={openAccordionSections.seo}
                    className="flex w-full items-center justify-between py-1 text-left"
                    onClick={() => toggleAccordionSection("seo")}
                    type="button"
                  >
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#545954]">
                      Search &amp; Social SEO
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 text-[#6B706B] transition-transform ${
                        openAccordionSections.seo ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {openAccordionSections.seo ? (
                    <div className="mt-3 space-y-4">
                      <div>
                        <div className="flex items-center justify-between">
                          <label
                            className="block text-xs font-medium text-[#171A17]"
                            htmlFor="article-seo-title"
                          >
                            Meta Title
                          </label>
                          <span className="font-mono text-[11px] text-[#545954]">
                            {(seoTitle || title).length}/70
                          </span>
                        </div>
                        <input
                          className="mt-1 min-h-9 w-full rounded-md border border-[#E2E5E0] bg-white px-2.5 text-xs text-[#171A17] outline-none focus:border-[#25372D]"
                          id="article-seo-title"
                          maxLength={120}
                          onChange={(e) => {
                            setSeoTitle(e.target.value);
                            markDirty();
                          }}
                          placeholder={title || "Default uses article title"}
                          type="text"
                          value={seoTitle}
                        />
                      </div>

                      <div>
                        <div className="flex items-center justify-between">
                          <label
                            className="block text-xs font-medium text-[#171A17]"
                            htmlFor="article-seo-desc"
                          >
                            Meta Description
                          </label>
                          <span className="font-mono text-[11px] text-[#545954]">
                            {(seoDescription || excerpt).length}/160
                          </span>
                        </div>
                        <textarea
                          className="mt-1 w-full rounded-md border border-[#E2E5E0] bg-white p-2.5 text-xs leading-relaxed text-[#171A17] outline-none focus:border-[#25372D]"
                          id="article-seo-desc"
                          maxLength={320}
                          onChange={(e) => {
                            setSeoDescription(e.target.value);
                            markDirty();
                          }}
                          placeholder="Concise summary for search engines & Open Graph…"
                          rows={3}
                          value={seoDescription}
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#171A17]">
                          Open Graph Image
                        </label>
                        <div className="mt-1 flex items-center gap-2">
                          <button
                            className="inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-md border border-[#E2E5E0] bg-[#FAFBF9] px-2.5 text-xs font-medium text-[#171A17] hover:bg-[#EEF1EC]"
                            onClick={() => setPickerTarget("og")}
                            type="button"
                          >
                            <ImageIcon aria-hidden="true" className="h-3.5 w-3.5" />
                            <span>{ogUrl ? "Change OG image" : "Select OG image"}</span>
                          </button>
                          {ogUrl ? (
                            <button
                              className="inline-flex min-h-9 items-center rounded-md border border-red-200 bg-red-50 px-2.5 text-xs text-red-800"
                              onClick={() => {
                                setOgImageKey(null);
                                markDirty();
                              }}
                              type="button"
                            >
                              Clear
                            </button>
                          ) : null}
                        </div>
                      </div>

                      <div>
                        <label
                          className="block text-xs font-medium text-[#171A17]"
                          htmlFor="article-canonical-url"
                        >
                          Canonical URL (optional)
                        </label>
                        <input
                          className="mt-1 min-h-9 w-full rounded-md border border-[#E2E5E0] bg-white px-2.5 font-mono text-xs text-[#171A17] outline-none focus:border-[#25372D]"
                          id="article-canonical-url"
                          onChange={(e) => {
                            setCanonicalUrl(e.target.value);
                            markDirty();
                          }}
                          placeholder="https://sakshamshakya.in/blog/..."
                          type="url"
                          value={canonicalUrl}
                        />
                      </div>

                      <div className="rounded-md border border-[#E2E5E0] bg-[#FAFBF9] p-3">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-[#545954]">
                          Illustrative Search Preview
                        </p>
                        <p className="mt-1.5 truncate text-xs text-[#166534]">
                          sakshamshakya.in/blog/{slug || "untitled"}
                        </p>
                        <p className="mt-0.5 line-clamp-1 text-sm font-medium text-[#1a0dab]">
                          {seoTitle.trim() || title.trim() || "Untitled Article"}
                        </p>
                        <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-[#545954]">
                          {seoDescription.trim() ||
                            excerpt.trim() ||
                            "Article summary preview will appear here."}
                        </p>
                      </div>
                    </div>
                  ) : null}
                </section>
              </div>
            </aside>
          </>
        ) : null}
      </div>

      <MediaPickerDialog
        imagesOnly
        onClose={() => setPickerTarget(null)}
        onSelect={(media) => {
          if (pickerTarget === "cover") {
            setCoverMediaKey(media.key);
            if (!coverMediaAlt) {
              setCoverMediaAlt(media.altText || media.filename);
            }
          } else if (pickerTarget === "og") {
            setOgImageKey(media.key);
          }
          markDirty();
        }}
        open={pickerTarget !== null}
        title={
          pickerTarget === "og"
            ? "Select Open Graph social preview image"
            : "Select article cover image"
        }
      />

      <ConfirmDialog
        confirmLabel="Delete article"
        description="This permanently deletes this article and removes it from your Digital Journal. Uploaded images remain in Media Library."
        isBusy={isDeleting}
        onCancel={() => setDeleteDialogOpen(false)}
        onConfirm={() => void handleDelete()}
        open={deleteDialogOpen}
        title={`Delete “${title.trim() || "Untitled Article"}”?`}
        destructive
      />
    </div>
  );
}
