"use client";

/**
 * Prints the formatted /resume view cleanly using native browser print styling.
 */
export function PrintResumeButton() {
  return (
    <button
      className="no-print inline-flex min-h-11 items-center justify-center rounded-sm bg-accent-primary px-5 py-2.5 text-sm font-medium text-text-on-accent transition-colors hover:bg-accent-hover"
      onClick={() => window.print()}
      type="button"
    >
      Print / Save as PDF
    </button>
  );
}
