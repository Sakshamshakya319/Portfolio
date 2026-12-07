"use client";

import Link from "next/link";
import { siteConfig } from "@/config/site";
import { IMPLEMENTED_PUBLIC_ROUTES } from "@/constants/routes";

export default function StudioError({
  retry,
}: Readonly<{
  error: unknown;
  retry: () => void;
}>) {
  return (
    <section aria-labelledby="studio-error-title" className="max-w-2xl py-10 sm:py-16">
      <h1
        className="text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl"
        id="studio-error-title"
      >
        {siteConfig.studioName} is unavailable.
      </h1>
      <p className="mt-3 max-w-prose text-neutral-700">
        No workspace data or management controls are available. You can retry or return
        to the public portfolio.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          className="inline-flex min-h-11 items-center rounded-md bg-neutral-900 px-4 py-2 font-medium text-white hover:bg-neutral-700"
          onClick={retry}
          type="button"
        >
          Try again
        </button>
        <Link
          className="inline-flex min-h-11 items-center underline underline-offset-4"
          href={IMPLEMENTED_PUBLIC_ROUTES.home}
        >
          Return to portfolio
        </Link>
      </div>
    </section>
  );
}
