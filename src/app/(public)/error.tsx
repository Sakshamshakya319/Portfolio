"use client";

import Link from "next/link";
import { IMPLEMENTED_PUBLIC_ROUTES } from "@/constants/routes";

export default function PublicError({
  retry,
}: Readonly<{
  error: unknown;
  retry: () => void;
}>) {
  return (
    <section aria-labelledby="public-error-title" className="py-16 sm:py-24">
      <h1
        className="text-2xl font-semibold tracking-tight text-white sm:text-3xl"
        id="public-error-title"
      >
        This page could not be loaded.
      </h1>
      <p className="mt-3 max-w-prose text-neutral-300">
        Try again, or return to the portfolio homepage.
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
    </section>
  );
}
