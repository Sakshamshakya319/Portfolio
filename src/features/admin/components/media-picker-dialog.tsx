"use client";

import {
  Check,
  FileText,
  Image as ImageIcon,
  Loader2,
  Search,
  Upload,
  X,
} from "lucide-react";
import { type ChangeEvent, useEffect, useState } from "react";
import { buildPublicMediaUrl } from "@/lib/cms/slug";
import type { CmsMediaRecord } from "@/lib/cms/types";
import { useStudioToast } from "./studio-toast";

const ACCEPTED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "application/pdf",
]);

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export async function uploadFileToMediaLibrary(
  file: File,
  options?: Readonly<{ folder?: string; altText?: string }>,
): Promise<CmsMediaRecord> {
  if (!ACCEPTED_MIME_TYPES.has(file.type)) {
    throw new Error("Only JPG, PNG, WebP, AVIF images or PDF documents are allowed.");
  }
  if (file.size <= 0 || file.size > 10 * 1024 * 1024) {
    throw new Error("File size must be between 1 byte and 10 MB.");
  }

  const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-").slice(0, 80);
  const folder = (options?.folder ?? "cms").replace(/[^a-zA-Z0-9/_-]/g, "");
  const key = `${folder}/${Date.now()}-${cleanName}`;

  const presignRes = await fetch("/api/admin/storage/presign-upload", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ key, contentType: file.type }),
  });
  const presignBody = (await presignRes.json()) as
    | { success: true; data: { url: string; key: string } }
    | { success: false; error?: { message?: string } };

  if (!presignRes.ok || !presignBody.success) {
    throw new Error(
      presignBody.success
        ? "Could not authorize upload."
        : (presignBody.error?.message ?? "Could not authorize upload."),
    );
  }

  const putRes = await fetch(presignBody.data.url, {
    method: "PUT",
    headers: { "Content-Type": file.type },
    body: file,
  });
  if (!putRes.ok) {
    throw new Error(`Storage upload returned HTTP ${putRes.status}.`);
  }

  const commitRes = await fetch("/api/admin/media/commit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      key: presignBody.data.key,
      filename: file.name,
      contentType: file.type,
      altText: options?.altText ?? "",
    }),
  });
  const commitBody = (await commitRes.json()) as
    | { success: true; data: { item: CmsMediaRecord } }
    | { success: false; error?: { message?: string } };

  if (!commitRes.ok || !commitBody.success) {
    throw new Error(
      commitBody.success
        ? "Could not verify uploaded file."
        : (commitBody.error?.message ?? "Could not verify uploaded file."),
    );
  }

  return commitBody.data.item;
}

/**
 * Reusable modal media browser and direct uploader for Cover Images, OG Images, and inline editor blocks.
 */
export function MediaPickerDialog({
  open,
  title = "Select Media",
  imagesOnly = true,
  onSelect,
  onClose,
}: Readonly<{
  open: boolean;
  title?: string;
  imagesOnly?: boolean;
  onSelect: (media: CmsMediaRecord) => void;
  onClose: () => void;
}>) {
  const { notify } = useStudioToast();
  const [items, setItems] = useState<CmsMediaRecord[]>([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    let cancelled = false;
    const params = new URLSearchParams();
    if (imagesOnly) params.set("kind", "image");
    if (search.trim()) params.set("search", search.trim());

    fetch(`/api/admin/media?${params.toString()}`, { cache: "no-store" })
      .then(async (res) => {
        const body = (await res.json()) as
          | { success: true; data: { items: CmsMediaRecord[] } }
          | { success: false; error?: { message?: string } };
        if (cancelled) return;
        if (!res.ok || !body.success) {
          setErrorMessage(
            body.success ? "Failed to load media." : (body.error?.message ?? "Failed to load media."),
          );
          return;
        }
        setErrorMessage(null);
        setItems(body.data.items);
      })
      .catch(() => {
        if (!cancelled) {
          setErrorMessage("Could not load media library.");
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [imagesOnly, open, search]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, open]);

  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setIsUploading(true);
    setErrorMessage(null);
    try {
      const saved = await uploadFileToMediaLibrary(file);
      setItems((prev) => [saved, ...prev.filter((i) => i.key !== saved.key)]);
      setSelectedKey(saved.key);
      notify({ title: "Media uploaded", description: saved.filename, variant: "success" });
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setIsUploading(false);
    }
  };

  if (!open) return null;

  const selectedItem = items.find((i) => i.key === selectedKey) ?? null;

  return (
    <div
      aria-modal="true"
      className="fixed inset-0 z-[95] flex items-center justify-center bg-black/50 p-3 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
    >
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-lg border border-[#E2E5E0] bg-white shadow-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-[#E2E5E0] px-4 py-3.5 sm:px-6">
          <div>
            <h2 className="text-base font-semibold text-[#171A17]">{title}</h2>
            <p className="text-xs text-[#545954]">
              Upload an image or select an asset from Neon Object Storage.
            </p>
          </div>
          <button
            aria-label="Close media dialog"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#545954] hover:bg-[#F3F5F2] hover:text-[#171A17]"
            onClick={onClose}
            type="button"
          >
            <X aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#E2E5E0] bg-[#F7F8F6] px-4 py-3 sm:px-6">
          <div className="relative min-w-[200px] flex-1">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#545954]"
            />
            <input
              aria-label="Search media"
              className="min-h-10 w-full rounded-md border border-[#E2E5E0] bg-white pl-9 pr-3 text-sm text-[#171A17] outline-none focus:border-[#25372D]"
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search filenames or alt text…"
              type="search"
              value={search}
            />
          </div>

          <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-md bg-[#25372D] px-3.5 text-xs font-medium text-white hover:bg-[#1B2921]">
            {isUploading ? (
              <Loader2 aria-hidden="true" className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Upload aria-hidden="true" className="h-3.5 w-3.5" />
            )}
            <span>{isUploading ? "Uploading…" : "Upload image"}</span>
            <input
              accept={imagesOnly ? "image/jpeg,image/png,image/webp,image/avif" : "image/jpeg,image/png,image/webp,image/avif,application/pdf"}
              className="sr-only"
              disabled={isUploading}
              onChange={(e) => void handleUpload(e)}
              type="file"
            />
          </label>
        </div>

        <div className="min-h-[260px] flex-1 overflow-y-auto p-4 sm:p-6">
          {errorMessage ? (
            <p className="mb-4 rounded-md border border-red-200 bg-red-50 p-3 text-xs text-red-900" role="alert">
              {errorMessage}
            </p>
          ) : null}

          {isLoading ? (
            <div className="flex h-48 items-center justify-center gap-2 text-sm text-[#545954]">
              <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
              <span>Loading media library…</span>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-48 flex-col items-center justify-center rounded-md border border-dashed border-[#D3D8D0] bg-[#F7F8F6] p-6 text-center">
              <ImageIcon aria-hidden="true" className="h-8 w-8 text-[#838882]" />
              <p className="mt-2 text-sm font-medium text-[#171A17]">No matching assets</p>
              <p className="mt-1 text-xs text-[#545954]">
                Upload a JPG, PNG, WebP, or AVIF image to insert it immediately.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {items.map((item) => {
                const isSelected = item.key === selectedKey;
                return (
                  <button
                    className={`group relative flex flex-col overflow-hidden rounded-md border text-left transition-all ${
                      isSelected
                        ? "border-[#25372D] ring-2 ring-[#25372D]/20"
                        : "border-[#E2E5E0] hover:border-[#B6BDB4]"
                    }`}
                    key={item.key}
                    onClick={() => setSelectedKey(item.key)}
                    type="button"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EEF1EC]">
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
                      {isSelected ? (
                        <span className="absolute right-2 top-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#25372D] text-white">
                          <Check aria-hidden="true" className="h-3 w-3" />
                        </span>
                      ) : null}
                    </div>
                    <div className="p-2">
                      <p className="truncate text-xs font-medium text-[#171A17]">
                        {item.filename}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] text-[#545954]">
                        {formatBytes(item.sizeBytes)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E5E0] bg-[#F7F8F6] px-4 py-3 sm:px-6">
          <p className="min-w-0 truncate font-mono text-xs text-[#545954]">
            {selectedItem ? selectedItem.key : "Choose an asset above"}
          </p>
          <div className="flex items-center gap-2">
            <button
              className="inline-flex min-h-10 items-center rounded-md border border-[#E2E5E0] bg-white px-4 text-sm font-medium text-[#171A17] hover:bg-[#F3F5F2]"
              onClick={onClose}
              type="button"
            >
              Cancel
            </button>
            <button
              className="inline-flex min-h-10 items-center rounded-md bg-[#25372D] px-4 text-sm font-medium text-white hover:bg-[#1B2921] disabled:cursor-not-allowed disabled:opacity-50"
              disabled={!selectedItem}
              onClick={() => {
                if (selectedItem) {
                  onSelect(selectedItem);
                  onClose();
                }
              }}
              type="button"
            >
              Insert selected
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
