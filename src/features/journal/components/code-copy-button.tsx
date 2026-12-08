"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

export function CodeCopyButton({ code }: Readonly<{ code: string }>) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      aria-label={copied ? "Copied code snippet" : "Copy code snippet"}
      className="inline-flex min-h-8 items-center gap-1.5 rounded border border-white/15 bg-white/5 px-2.5 font-mono text-[11px] font-medium text-neutral-200 transition-colors hover:bg-white/15 hover:text-white"
      onClick={() => void handleCopy()}
      type="button"
    >
      {copied ? (
        <>
          <Check aria-hidden="true" className="h-3.5 w-3.5 text-emerald-400" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy aria-hidden="true" className="h-3.5 w-3.5" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}
