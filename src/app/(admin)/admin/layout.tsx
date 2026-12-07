import type { Metadata } from "next";
import type { ReactNode } from "react";
import { StudioShell } from "@/components/layout/studio-shell";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: siteConfig.studioName },
  robots: {
    index: false,
    follow: false,
  },
};

export default function StudioLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <StudioShell>{children}</StudioShell>;
}
