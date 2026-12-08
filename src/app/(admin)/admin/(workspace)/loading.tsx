import { siteConfig } from "@/config/site";

/**
 * Neutral route-level Suspense fallback for Portfolio Studio authentication and workspace views.
 */
export default function StudioLoading() {
  return (
    <main
      aria-label={`Loading ${siteConfig.studioName}`}
      className="flex min-h-screen items-center justify-center bg-[#F7F6F2] px-6 text-[#191917]"
      role="status"
    >
      <div className="flex flex-col items-center gap-3 text-center">
        <div
          aria-hidden="true"
          className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#D0CCC0] bg-white font-mono text-xs font-semibold tracking-widest text-[#191917]"
        >
          SS
        </div>
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#595851]">
          Loading {siteConfig.studioName}…
        </p>
      </div>
    </main>
  );
}
