import Link from "next/link";
import { PublicShell } from "@/components/layout/public-shell";
import { IMPLEMENTED_PUBLIC_ROUTES } from "@/constants/routes";

export default function NotFound() {
  return (
    <PublicShell>
      <section
        aria-labelledby="not-found-title"
        className="editorial-container py-16 sm:py-24"
      >
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-primary">
          404 · Not Found
        </p>
        <h1
          className="text-section-heading mt-3 text-text-primary"
          id="not-found-title"
        >
          Page not found
        </h1>
        <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-text-secondary">
          This address does not match a page in the portfolio archive.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            className="inline-flex min-h-11 items-center justify-center rounded-sm bg-accent-primary px-5 py-2.5 text-sm font-medium text-text-on-accent transition-colors hover:bg-accent-hover"
            href={IMPLEMENTED_PUBLIC_ROUTES.home}
          >
            Return home
          </Link>
          <Link
            className="inline-flex min-h-11 items-center justify-center rounded-sm border border-border-default bg-bg-surface px-5 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-border-strong hover:bg-bg-elevated"
            href={IMPLEMENTED_PUBLIC_ROUTES.work}
          >
            Explore Work
          </Link>
        </div>
      </section>
    </PublicShell>
  );
}
