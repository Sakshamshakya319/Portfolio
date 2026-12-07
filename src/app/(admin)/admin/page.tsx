import { siteConfig } from "@/config/site";

export default function StudioUnavailablePage() {
  return (
    <section aria-labelledby="studio-unavailable-title" className="max-w-2xl py-10 sm:py-16">
      <p className="text-sm font-medium text-neutral-600">{siteConfig.studioName}</p>
      <h1
        className="mt-3 text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl"
        id="studio-unavailable-title"
      >
        Administrative workspace unavailable
      </h1>
      <p className="mt-4 max-w-prose leading-7 text-neutral-700">
        Administrative access has not been configured. Workspace data and management
        actions are unavailable.
      </p>
    </section>
  );
}
