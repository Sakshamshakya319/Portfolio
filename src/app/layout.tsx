import type { Metadata } from "next";
import { publicEnv } from "@/config/public-env";
import { siteConfig } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: publicEnv.appUrl,
  title: {
    default: `${siteConfig.authorName} — ${siteConfig.name}`,
    template: `%s | ${siteConfig.authorName} · ${siteConfig.name}`,
  },
  description: siteConfig.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      data-theme={siteConfig.defaultExperience}
      lang={siteConfig.defaultLocale}
    >
      <body className="min-h-screen bg-bg-base font-sans text-text-primary antialiased selection:bg-accent-muted selection:text-text-primary">
        {children}
      </body>
    </html>
  );
}
