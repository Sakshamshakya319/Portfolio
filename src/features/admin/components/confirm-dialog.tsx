"use client";

import { Loader2 } from "lucide-react";
import { useEffect } from "react";

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Confirm",
  destructive = false,
  isBusy = false,
  onConfirm,
  onCancel,
}: Readonly<{
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  destructive?: boolean;
  isBusy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}>) {
  useEffect(() => {
    if (!open) {
      return;
    }
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isBusy) {
        onCancel();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isBusy, onCancel, open]);

  if (!open) {
    return null;
  }

  return (
    <div
      aria-modal="true"
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/45 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isBusy) {
          onCancel();
        }
      }}
      role="dialog"
    >
      <div className="w-full max-w-md rounded-md border border-[#E2E5E0] bg-white p-6 shadow-xl">
        <h2 className="text-base font-semibold text-[#171A17]">{title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#545954]">{description}</p>
        <div className="mt-6 flex flex-wrap justify-end gap-2.5">
          <button
            className="inline-flex min-h-10 items-center justify-center rounded-md border border-[#E2E5E0] bg-white px-4 text-sm font-medium text-[#171A17] hover:bg-[#F3F5F2] disabled:opacity-60"
            disabled={isBusy}
            onClick={onCancel}
            type="button"
          >
            Cancel
          </button>
          <button
            className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-medium text-white disabled:opacity-60 ${
              destructive
                ? "bg-[#B91C1C] hover:bg-[#991B1B]"
                : "bg-[#25372D] hover:bg-[#1B2921]"
            }`}
            disabled={isBusy}
            onClick={onConfirm}
            type="button"
          >
            {isBusy ? <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" /> : null}
            <span>{confirmLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
