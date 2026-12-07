"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PUBLIC_NAVIGATION_ITEMS } from "@/constants/routes";

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Client leaf boundary rendering top-level navigation links with active route semantics.
 */
export function PrimaryNavLinks() {
  const pathname = usePathname() ?? "/";

  return (
    <nav aria-label="Primary navigation" className="hidden lg:block">
      <ul className="flex items-center gap-1">
        {PUBLIC_NAVIGATION_ITEMS.map((item) => {
          const active = isRouteActive(pathname, item.href);

          return (
            <li key={item.href}>
              <Link
                aria-current={active ? "page" : undefined}
                className={`relative inline-flex min-h-11 items-center rounded-sm px-3.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-bg-elevated/80 text-text-primary"
                    : "text-text-secondary hover:bg-bg-surface/70 hover:text-text-primary"
                }`}
                href={item.href}
              >
                <span>{item.label}</span>
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3.5 bottom-1.5 h-0.5 rounded-full bg-accent-primary"
                  />
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
