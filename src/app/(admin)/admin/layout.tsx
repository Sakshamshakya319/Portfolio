import type { Metadata } from "next";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: {
    default: siteConfig.studioName,
    template: `%s · ${siteConfig.studioName}`,
  },
  robots: {
    index: false,
    follow: false,
  },
};

/**
 * Root metadata shell for all administrative routes without imposing the workspace sidebar
 * onto unauthenticated authentication screens.
 */
export default function AdminRootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <>{children}</>;
}
