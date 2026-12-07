import { siteConfig } from "@/config/site";

/**
 * Route-level Suspense fallback for public pages.
 * Separate from the first-visit introductory experience.
 */
export default function PublicLoading() {
  return (
    <section
      aria-label="Loading route content"
      className="archive-grid-surface py-16 sm:py-24"
      role="status"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl border border-border-subtle bg-bg-surface p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <svg
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-accent-primary motion-safe:animate-pulse"
              fill="none"
              viewBox="0 0 24 24"
            >
              <polygon
                points="12,2 21,7 21,17 12,22 3,17 3,7"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M12 2V22M3 7L21 17M21 7L3 17"
                opacity="0.55"
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-hover">
              {siteConfig.name} · {siteConfig.brand}
            </p>
          </div>

          <p className="mt-4 font-display text-lg font-medium text-text-primary">
            Loading page…
          </p>
          <p className="mt-1 text-sm text-text-secondary">
            Preparing the requested archive view.
          </p>

          <div
            aria-hidden="true"
            className="mt-6 space-y-2.5 border-t border-border-subtle pt-5"
          >
            <div className="h-2.5 w-3/4 bg-bg-elevated" />
            <div className="h-2.5 w-1/2 bg-bg-elevated" />
          </div>
        </div>
      </div>
    </section>
  );
}
