import Link from "next/link";
import type { ReactNode } from "react";
import { SkipToContent } from "@/components/layout/skip-to-content";
import { MobileNavDrawer } from "@/components/navigation/mobile-nav-drawer";
import { PrimaryNavLinks } from "@/components/navigation/primary-nav-links";
import { siteConfig } from "@/config/site";
import {
  FOOTER_PRIMARY_LINKS,
  FOOTER_UTILITY_LINKS,
  IMPLEMENTED_PUBLIC_ROUTES,
} from "@/constants/routes";
import { ThemeExperienceToggle } from "@/features/identity/components/theme-experience-toggle";
import { RouteTransition } from "@/experience/transitions/route-transition";

export function PublicShell({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <div
      className="flex min-h-screen flex-col bg-bg-base text-text-primary"
      id="public-app-shell"
    >
      <SkipToContent />

      <header className="sticky top-0 z-30 border-b border-border-subtle bg-bg-base/92 backdrop-blur-md">
        <div className="editorial-container relative flex items-center justify-between gap-4 py-2.5">
          <Link
            className="group inline-flex min-h-11 items-center gap-3 pr-2"
            href={siteConfig.routes.home}
          >
            <svg
              aria-hidden="true"
              className="h-6 w-6 shrink-0 text-accent-graphic transition-transform duration-300 group-hover:rotate-12"
              fill="none"
              viewBox="0 0 24 24"
            >
              <polygon
                points="12,2 21,7 21,17 12,22 3,17 3,7"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <path
                d="M12 2V22M3 7L21 17M21 7L3 17"
                opacity="0.55"
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-sm font-semibold tracking-tight text-text-primary sm:text-base">
                {siteConfig.authorName}
              </span>
              <span className="text-[11px] font-medium tracking-wide text-text-tertiary">
                {siteConfig.brand}
              </span>
            </span>
          </Link>

          <PrimaryNavLinks />

          <div className="flex items-center gap-2">
            <ThemeExperienceToggle />
            <Link
              className="hidden min-h-11 items-center rounded-sm border border-border-default bg-bg-surface px-4 text-sm font-medium text-text-primary transition-colors hover:border-border-strong hover:bg-bg-elevated lg:inline-flex"
              href={IMPLEMENTED_PUBLIC_ROUTES.resume}
            >
              Résumé
            </Link>
            <MobileNavDrawer />
          </div>
        </div>
      </header>

      <main
        className="w-full flex-1 scroll-mt-20"
        id="main-content"
        tabIndex={-1}
      >
        <RouteTransition>{children}</RouteTransition>
      </main>

      <footer className="border-t border-border-subtle bg-bg-sunken">
        <div className="editorial-container grid gap-8 py-10 md:grid-cols-12">
          <div className="space-y-2.5 md:col-span-5">
            <div className="flex items-center gap-2.5">
              <svg
                aria-hidden="true"
                className="h-5 w-5 text-accent-graphic"
                fill="none"
                viewBox="0 0 24 24"
              >
                <polygon
                  points="12,2 21,7 21,17 12,22 3,17 3,7"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <path
                  d="M12 2V22M3 7L21 17M21 7L3 17"
                  opacity="0.5"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </svg>
              <p className="font-display text-base font-semibold tracking-tight text-text-primary">
                {siteConfig.authorName}
              </p>
            </div>
            <p className="text-sm font-medium text-accent-primary">
              {siteConfig.name} · {siteConfig.brand}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-text-tertiary">
              Software engineering case studies, technical essays, and interactive visual studies built from thought to creation.
            </p>
          </div>

          <div className="space-y-2 md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-text-tertiary">
              Portfolio
            </h2>
            <ul className="space-y-0.5 text-sm text-text-secondary">
              {FOOTER_PRIMARY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    className="inline-flex min-h-10 items-center transition-colors hover:text-text-primary"
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-text-tertiary">
              Connect & Context
            </h2>
            <ul className="space-y-0.5 text-sm text-text-secondary">
              {FOOTER_UTILITY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    className="inline-flex min-h-10 items-center transition-colors hover:text-text-primary"
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="border-t border-border-subtle pt-3 text-xs leading-relaxed text-text-tertiary">
              Open for product engineering roles, interface systems, and creative web collaborations.
            </p>
          </div>
        </div>

        <div className="border-t border-border-subtle">
          <div className="editorial-container flex flex-col gap-2 py-4 text-xs text-text-tertiary sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {siteConfig.copyrightYear} {siteConfig.authorName}. {siteConfig.name} —{" "}
              {siteConfig.brand}.
            </p>
            <p>From thought to creation.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
