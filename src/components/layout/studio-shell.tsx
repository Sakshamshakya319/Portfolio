import Link from "next/link";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { IMPLEMENTED_ADMIN_ROUTES } from "@/constants/routes";
import { SkipToContent } from "@/components/layout/skip-to-content";

export function StudioShell({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <div className="studio-shell min-h-screen bg-neutral-100 text-neutral-950">
      <SkipToContent />
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex min-h-16 w-full max-w-[1400px] items-center px-4 sm:px-6 lg:px-8">
          <p className="font-semibold tracking-tight">{siteConfig.studioName}</p>
        </div>
      </header>
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <aside className="border-b border-neutral-200 bg-white p-4 sm:p-6 lg:min-h-[calc(100vh-4rem)] lg:border-b-0 lg:border-r">
          <nav aria-label="Portfolio Studio navigation">
            <ul>
              <li>
                <Link
                  className="inline-flex min-h-11 items-center font-medium underline-offset-4 hover:underline"
                  href={IMPLEMENTED_ADMIN_ROUTES.unavailable}
                >
                  Workspace overview
                </Link>
              </li>
            </ul>
          </nav>
          <p className="mt-4 max-w-xs text-sm leading-6 text-neutral-700">
            Management tools are unavailable until administrative access is configured.
          </p>
        </aside>
        <main
          className="min-w-0 px-4 py-6 sm:px-6 lg:px-10"
          id="main-content"
          tabIndex={-1}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
