"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import {
  IMPLEMENTED_PUBLIC_ROUTES,
  PUBLIC_NAVIGATION_ITEMS,
} from "@/constants/routes";

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Accessible mobile navigation drawer isolated as a client leaf boundary.
 */
export function MobileNavDrawer() {
  const pathname = usePathname() ?? "/";
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <button
        ref={toggleRef}
        aria-controls={panelId}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border border-border-default bg-bg-surface px-3.5 text-sm font-medium text-text-primary transition-colors hover:border-border-strong hover:bg-bg-elevated"
        onClick={() => setIsOpen((prev) => !prev)}
        type="button"
      >
        {isOpen ? "Close" : "Menu"}
      </button>

      {isOpen ? (
        <div
          className="editorial-card-shadow absolute inset-x-0 top-full z-40 border-b border-border-default bg-bg-surface px-4 py-4 sm:px-6"
          id={panelId}
        >
          <ul className="divide-y divide-border-subtle">
            {PUBLIC_NAVIGATION_ITEMS.map((item) => {
              const active = isRouteActive(pathname, item.href);

              return (
                <li key={item.href}>
                  <Link
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-11 items-center justify-between py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? "text-accent-primary"
                        : "text-text-primary hover:text-accent-primary"
                    }`}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                  >
                    <span>{item.label}</span>
                    {active ? (
                      <span className="text-xs font-medium text-accent-primary">Active</span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                aria-current={pathname === IMPLEMENTED_PUBLIC_ROUTES.now ? "page" : undefined}
                className="flex min-h-11 items-center justify-between py-2.5 text-sm text-text-secondary hover:text-text-primary"
                href={IMPLEMENTED_PUBLIC_ROUTES.now}
                onClick={() => setIsOpen(false)}
              >
                <span>Now</span>
                <span className="text-xs text-text-tertiary">Focus</span>
              </Link>
            </li>
            <li>
              <Link
                aria-current={pathname === IMPLEMENTED_PUBLIC_ROUTES.resume ? "page" : undefined}
                className="flex min-h-11 items-center justify-between py-2.5 text-sm text-text-secondary hover:text-text-primary"
                href={IMPLEMENTED_PUBLIC_ROUTES.resume}
                onClick={() => setIsOpen(false)}
              >
                <span>Résumé</span>
                <span className="text-xs text-text-tertiary">Print / View</span>
              </Link>
            </li>
          </ul>
        </div>
      ) : null}
    </div>
  );
}
