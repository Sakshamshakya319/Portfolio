"use client";

import { usePathname } from "next/navigation";
import { type ReactNode, useEffect } from "react";
import { markDocumentIntroBypassedOnSubroute } from "@/features/identity/intro/controller";

/**
 * Lightweight reduced-motion-safe route entrance wrapper.
 * Skips initial animation on "/" so the pre-hydrated intro stage never collides with fade transforms,
 * and marks document intro bypassed when a visitor enters directly on a subroute before navigating home.
 */
export function RouteTransition({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const pathname = usePathname();
  const shouldAnimateEntrance = pathname !== "/";

  useEffect(() => {
    if (pathname !== "/") {
      markDocumentIntroBypassedOnSubroute();
    }
  }, [pathname]);

  return (
    <div
      className={shouldAnimateEntrance ? "route-transition-enter" : undefined}
      key={pathname}
    >
      {children}
    </div>
  );
}
