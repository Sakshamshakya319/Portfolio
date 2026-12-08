"use client";

import {
  Copy,
  FileText,
  Grid,
  Image as ImageIcon,
  List,
  Loader2,
  RefreshCw,
  Search,
  Trash2,
  Upload,
} from "lucide-react";
import { type ChangeEvent, type DragEvent, useCallback, useState } from "react";
import { buildPublicMediaUrl } from "@/lib/cms/slug";
import type { CmsMediaRecord, MediaKind } from "@/lib/cms/types";
import { ConfirmDialog } from "./confirm-dialog";
import { uploadFileToMediaLibrary } from "./media-picker-dialog";
import { useStudioToast } from "./studio-toast";

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function MediaLibraryManager({
  initialItems,
}: Readonly<{
  initialItems: readonly CmsMediaRecord[];
}>) {
  const { notify } = useStudioToast();
  const [items, setItems] = useState<CmsMediaRecord[]>([...initialItems]);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [kindFilter, setKindFilter] = useState<"all" | MediaKind>("all");
  const [search, setSearch] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const [selectedItem, setSelectedItem] = useState<CmsMediaRecord | null>(
    initialItems[0] ?? null,
  );
  const [altTextDraft, setAltTextDraft] = useState(initialItems[0]?.altText ?? "");
  const [captionDraft, setCaptionDraft] = useState(initialItems[0]?.caption ?? "");
  const [isSavingMeta, setIsSavingMeta] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<CmsMediaRecord | null>(null);
  const [conflictMessage, setConflictMessage] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const selectMediaItem = (item: CmsMediaRecord | null) => {
    setSelectedItem(item);
    setAltTextDraft(item?.altText ?? "");
    setCaptionDraft(item?.caption ?? "");
  };

  const reloadMedia = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const params = new URLSearchParams();
      if (kindFilter !== "all") params.set("kind", kindFilter);
      if (search.trim()) params.set("search", search.trim());
      const res = await fetch(`/api/admin/media?${params.toString()}`, {
        cache: "no-store",
      });
      const body = (await res.json()) as
        | { success: true; data: { items: CmsMediaRecord[] } }
        | { success: false; error?: { message?: string } };
      if (!res.ok || !body.success) {
        notify({
          title: "Refresh failed",
          description: body.success ? "Error" : (body.error?.message ?? "Error"),
          variant: "error",
        });
        return;
      }
      setItems(body.data.items);
    } finally {
      setIsRefreshing(false);
    }
  }, [kindFilter, notify, search]);

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setIsUploading(true);
    try {
      let uploadedCount = 0;
      for (const file of Array.from(fileList)) {
        const saved = await uploadFileToMediaLibrary(file);
        setItems((prev) => [saved, ...prev.filter((i) => i.key !== saved.key)]);
        selectMediaItem(saved);
        uploadedCount += 1;
      }
      notify({
        title: uploadedCount === 1 ? "File uploaded" : `${uploadedCount} files uploaded`,
        description: "Validated and stored securely in Neon Object Storage.",
        variant: "success",
      });
    } catch (err) {
      notify({
        title: "Upload rejected",
        description: err instanceof Error ? err.message : "Could not upload asset.",
        variant: "error",
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    void handleFiles(files).finally(() => {
      e.target.value = "";
    });
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    void handleFiles(e.dataTransfer.files);
  };

  const handleSaveMetadata = async () => {
    if (!selectedItem) return;
    setIsSavingMeta(true);
    try {
      const res = await fetch("/api/admin/media", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key: selectedItem.key,
          altText: altTextDraft,
          caption: captionDraft,
        }),
      });
      const body = (await res.json()) as
        | { success: true; data: { item: CmsMediaRecord } }
        | { success: false; error?: { message?: string } };
      if (!res.ok || !body.success) {
        notify({
          title: "Save failed",
          description: body.success ? "Error" : (body.error?.message ?? "Error"),
          variant: "error",
        });
        return;
      }
      const updated = body.data.item;
      setItems((prev) => prev.map((i) => (i.key === updated.key ? updated : i)));
      selectMediaItem(updated);
      notify({ title: "Media metadata updated", variant: "success" });
    } finally {
      setIsSavingMeta(false);
    }
  };

  const handleDeleteConfirm = async (force = false) => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      const res = await fetch("/api/admin/media", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: deleteTarget.key, force }),
      });
      const body = (await res.json()) as
        | { success: true }
        | { success: false; error?: { code?: string; message?: string } };

      if (res.status === 409 && !body.success) {
        setConflictMessage(
          body.error?.message ?? "This asset is referenced by existing content.",
        );
        return;
      }

      if (!res.ok || !body.success) {
        notify({
          title: "Deletion failed",
          description: body.success ? "Error" : (body.error?.message ?? "Error"),
          variant: "error",
        });
        return;
      }

      setItems((prev) => prev.filter((i) => i.key !== deleteTarget.key));
      if (selectedItem?.key === deleteTarget.key) {
        selectMediaItem(null);
      }
      setDeleteTarget(null);
      setConflictMessage(null);
      notify({ title: "Asset deleted", variant: "success" });
    } finally {
      setIsDeleting(false);
    }
  };

  const filteredItems = items.filter((item) => {
    if (kindFilter !== "all" && item.kind !== kindFilter) return false;
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      return (
        item.filename.toLowerCase().includes(q) ||
        item.key.toLowerCase().includes(q) ||
        item.altText.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#171A17]">
            Media Library
          </h1>
          <p className="mt-1 text-sm text-[#545954]">
            Manage verified editorial images and documents stored in object storage.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-[#E2E5E0] bg-white px-3 text-xs font-medium text-[#171A17] hover:bg-[#F3F5F2]"
            disabled={isRefreshing}
            onClick={() => void reloadMedia()}
            type="button"
          >
            <RefreshCw
              aria-hidden="true"
              className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin" : ""}`}
            />
            <span>Sync</span>
          </button>

          <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-md bg-[#25372D] px-4 text-sm font-medium text-white hover:bg-[#1B2921]">
            {isUploading ? (
              <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
            ) : (
              <Upload aria-hidden="true" className="h-4 w-4" />
            )}
            <span>{isUploading ? "Uploading…" : "Upload media"}</span>
            <input
              accept="image/jpeg,image/png,image/webp,image/avif,application/pdf"
              className="sr-only"
              disabled={isUploading}
              multiple
              onChange={handleFileInput}
              type="file"
            />
          </label>
        </div>
      </div>

      {/* Drag and drop zone */}
      <div
        className={`rounded-md border-2 border-dashed p-5 text-center transition-colors ${
          isDragging
            ? "border-[#25372D] bg-[#EEF1EC]"
            : "border-[#D3D8D0] bg-white"
        }`}
        onDragLeave={() => setIsDragging(false)}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDrop={handleDrop}
      >
        <p className="text-sm font-medium text-[#171A17]">
          Drag and drop images or PDFs here
        </p>
        <p className="mt-1 text-xs text-[#545954]">
          Supports JPG, PNG, WebP, AVIF, and PDF up to 10 MB. Magic-byte verified server-side.
        </p>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative min-w-[210px] sm:w-64">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#545954]"
            />
            <input
              aria-label="Filter media assets"
              className="min-h-10 w-full rounded-md border border-[#E2E5E0] bg-white pl-9 pr-3 text-sm text-[#171A17] outline-none focus:border-[#25372D]"
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search assets…"
              type="search"
              value={search}
            />
          </div>

          <div className="inline-flex rounded-md border border-[#E2E5E0] bg-white p-0.5">
            {(["all", "image", "document"] as const).map((kind) => (
              <button
                className={`min-h-8 rounded px-3 text-xs font-medium capitalize ${
                  kindFilter === kind
                    ? "bg-[#EEF1EC] text-[#171A17]"
                    : "text-[#545954] hover:text-[#171A17]"
                }`}
                key={kind}
                onClick={() => setKindFilter(kind)}
                type="button"
              >
                {kind === "all" ? "All files" : `${kind}s`}
              </button>
            ))}
          </div>
        </div>

        <div className="inline-flex rounded-md border border-[#E2E5E0] bg-white p-0.5">
          <button
            aria-label="Grid view"
            aria-pressed={viewMode === "grid"}
            className={`inline-flex h-8 w-8 items-center justify-center rounded ${
              viewMode === "grid" ? "bg-[#EEF1EC] text-[#171A17]" : "text-[#545954]"
            }`}
            onClick={() => setViewMode("grid")}
            type="button"
          >
            <Grid aria-hidden="true" className="h-4 w-4" />
          </button>
          <button
            aria-label="List view"
            aria-pressed={viewMode === "list"}
            className={`inline-flex h-8 w-8 items-center justify-center rounded ${
              viewMode === "list" ? "bg-[#EEF1EC] text-[#171A17]" : "text-[#545954]"
            }`}
            onClick={() => setViewMode("list")}
            type="button"
          >
            <List aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Main gallery/list */}
        <div className="min-w-0 lg:col-span-8">
          {filteredItems.length === 0 ? (
            <div className="rounded-md border border-[#E2E5E0] bg-white p-10 text-center">
              <ImageIcon aria-hidden="true" className="mx-auto h-8 w-8 text-[#838882]" />
              <p className="mt-2 text-sm font-medium text-[#171A17]">
                No stored media matches this view
              </p>
              <p className="mt-1 text-xs text-[#545954]">
                Upload images above or clear active filters.
              </p>
            </div>
          ) : viewMode === "grid" ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {filteredItems.map((item) => {
                const isSelected = selectedItem?.key === item.key;
                return (
                  <button
                    className={`group overflow-hidden rounded-md border bg-white text-left transition-all ${
                      isSelected
                        ? "border-[#25372D] ring-2 ring-[#25372D]/20"
                        : "border-[#E2E5E0] hover:border-[#B6BDB4]"
                    }`}
                    key={item.key}
                    onClick={() => selectMediaItem(item)}
                    type="button"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#EEF1EC]">
                      {item.kind === "image" ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          alt={item.altText || item.filename}
                          className="h-full w-full object-cover"
                          loading="lazy"
                          src={buildPublicMediaUrl(item.key)}
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <FileText aria-hidden="true" className="h-8 w-8 text-[#545954]" />
                        </div>
                      )}
                    </div>
                    <div className="p-2.5">
                      <p className="truncate text-xs font-medium text-[#171A17]">
                        {item.filename}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-[#545954]">
                        {formatBytes(item.sizeBytes)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="overflow-x-auto rounded-md border border-[#E2E5E0] bg-white">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E2E5E0] bg-[#F7F8F6] font-mono text-[11px] uppercase tracking-wider text-[#545954]">
                    <th className="px-4 py-2.5 font-medium">File</th>
                    <th className="px-4 py-2.5 font-medium">Type</th>
                    <th className="px-4 py-2.5 font-medium">Size</th>
                    <th className="px-4 py-2.5 text-right font-medium">Select</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E5E0]">
                  {filteredItems.map((item) => (
                    <tr
                      className={
                        selectedItem?.key === item.key ? "bg-[#EEF1EC]" : "hover:bg-[#F7F8F6]"
                      }
                      key={item.key}
                    >
                      <td className="px-4 py-2.5 font-medium text-[#171A17]">
                        {item.filename}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-xs text-[#545954]">
                        {item.contentType}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-xs text-[#545954]">
                        {formatBytes(item.sizeBytes)}
                      </td>
                      <td className="px-4 py-2.5 text-right">
                        <button
                          className="rounded border border-[#E2E5E0] bg-white px-2.5 py-1 text-xs font-medium text-[#171A17] hover:bg-[#F3F5F2]"
                          onClick={() => selectMediaItem(item)}
                          type="button"
                        >
                          Inspect
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Right Detail & Metadata Panel */}
        <aside className="rounded-md border border-[#E2E5E0] bg-white p-4 sm:p-5 lg:col-span-4">
          {selectedItem ? (
            <div className="space-y-4">
              <div className="aspect-[16/10] w-full overflow-hidden rounded border border-[#E2E5E0] bg-[#F7F8F6]">
                {selectedItem.kind === "image" ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    alt={selectedItem.altText || selectedItem.filename}
                    className="h-full w-full object-contain"
                    src={buildPublicMediaUrl(selectedItem.key)}
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-1 text-xs text-[#545954]">
                    <FileText aria-hidden="true" className="h-8 w-8" />
                    <span>{selectedItem.filename}</span>
                  </div>
                )}
              </div>

              <div>
                <p className="truncate text-sm font-semibold text-[#171A17]">
                  {selectedItem.filename}
                </p>
                <p className="mt-0.5 break-all font-mono text-[11px] text-[#545954]">
                  {selectedItem.key}
                </p>
                <p className="mt-1 font-mono text-[11px] text-[#545954]">
                  {selectedItem.contentType} · {formatBytes(selectedItem.sizeBytes)}
                </p>
              </div>

              <div className="space-y-3 border-t border-[#E2E5E0] pt-3">
                <div>
                  <label
                    className="block text-xs font-medium text-[#171A17]"
                    htmlFor="media-alt-input"
                  >
                    Alternative text
                  </label>
                  <input
                    className="mt-1 min-h-10 w-full rounded-md border border-[#E2E5E0] bg-white px-3 text-sm text-[#171A17] outline-none focus:border-[#25372D]"
                    id="media-alt-input"
                    onChange={(e) => setAltTextDraft(e.target.value)}
                    placeholder="Describe this visual for accessibility"
                    type="text"
                    value={altTextDraft}
                  />
                </div>

                <div>
                  <label
                    className="block text-xs font-medium text-[#171A17]"
                    htmlFor="media-caption-input"
                  >
                    Caption
                  </label>
                  <textarea
                    className="mt-1 w-full rounded-md border border-[#E2E5E0] bg-white p-2.5 text-sm text-[#171A17] outline-none focus:border-[#25372D]"
                    id="media-caption-input"
                    onChange={(e) => setCaptionDraft(e.target.value)}
                    placeholder="Optional editorial caption"
                    rows={2}
                    value={captionDraft}
                  />
                </div>

                <button
                  className="inline-flex min-h-9 w-full items-center justify-center rounded-md bg-[#25372D] px-3 text-xs font-medium text-white hover:bg-[#1B2921] disabled:opacity-60"
                  disabled={isSavingMeta}
                  onClick={() => void handleSaveMetadata()}
                  type="button"
                >
                  {isSavingMeta ? "Saving metadata…" : "Save metadata"}
                </button>
              </div>

              <div className="flex flex-wrap gap-2 border-t border-[#E2E5E0] pt-3">
                <button
                  className="inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-md border border-[#E2E5E0] bg-white px-3 text-xs font-medium text-[#171A17] hover:bg-[#F3F5F2]"
                  onClick={() => {
                    const url = buildPublicMediaUrl(selectedItem.key);
                    void navigator.clipboard.writeText(url);
                    notify({ title: "Copied asset URL", description: url, variant: "info" });
                  }}
                  type="button"
                >
                  <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Copy URL</span>
                </button>

                <button
                  className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-md border border-red-200 bg-red-50 px-3 text-xs font-medium text-red-800 hover:bg-red-100"
                  onClick={() => {
                    setConflictMessage(null);
                    setDeleteTarget(selectedItem);
                  }}
                  type="button"
                >
                  <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ) : (
            <p className="text-sm text-[#545954]">
              Select a media file to preview, copy its stable URL, edit alt text, or remove it.
            </p>
          )}
        </aside>
      </div>

      <ConfirmDialog
        confirmLabel={conflictMessage ? "Force delete asset" : "Delete asset"}
        description={
          conflictMessage
            ? conflictMessage
            : `Permanently delete "${deleteTarget?.filename ?? ""}" from Neon Object Storage?`
        }
        destructive
        isBusy={isDeleting}
        onCancel={() => {
          setDeleteTarget(null);
          setConflictMessage(null);
        }}
        onConfirm={() => void handleDeleteConfirm(Boolean(conflictMessage))}
        open={Boolean(deleteTarget)}
        title={conflictMessage ? "Asset is currently referenced" : "Delete media asset?"}
      />
    </div>
  );
}
