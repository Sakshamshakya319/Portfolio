import { siteConfig } from "@/config/site";

/**
 * Route-level Suspense fallback for the isolated Portfolio Studio route group.
 */
export default function StudioLoading() {
  return (
    <section
      aria-label={`Loading ${siteConfig.studioName}`}
      className="border border-neutral-200 bg-white p-6"
      role="status"
    >
      <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
        {siteConfig.studioName}
      </p>
      <p className="mt-2 text-sm font-medium text-neutral-900">
        Loading {siteConfig.studioName}…
      </p>
    </section>
  );
}
