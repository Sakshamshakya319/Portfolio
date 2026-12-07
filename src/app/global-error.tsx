"use client";

import "./globals.css";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { IMPLEMENTED_PUBLIC_ROUTES } from "@/constants/routes";

export default function GlobalError({
  retry,
}: Readonly<{
  error: unknown;
  retry: () => void;
}>) {
  return (
    <html lang={siteConfig.defaultLocale}>
      <head>
        <title>{`Something went wrong | ${siteConfig.name}`}</title>
      </head>
      <body className="min-h-screen bg-neutral-950 font-sans text-neutral-100 antialiased">
        <main className="mx-auto flex min-h-screen w-full max-w-[1200px] flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            The portfolio could not be displayed.
          </h1>
          <p className="mt-4 max-w-prose text-neutral-300">
            Try loading the application again, or return to the homepage.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              className="inline-flex min-h-11 items-center rounded-md bg-white px-4 py-2 font-medium text-neutral-950 hover:bg-neutral-200"
              onClick={retry}
              type="button"
            >
              Try again
            </button>
            <Link
              className="inline-flex min-h-11 items-center underline underline-offset-4"
              href={IMPLEMENTED_PUBLIC_ROUTES.home}
            >
              Return home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
