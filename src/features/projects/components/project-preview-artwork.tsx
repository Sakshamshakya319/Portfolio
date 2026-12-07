import Image from "next/image";
import type { ProjectRecord } from "@/features/projects/data/projects";

/**
 * Proportionate 16:10 visual showcase container rendering each project's
 * verified interface screenshot or conceptual design screen.
 */
export function ProjectPreviewArtwork({
  project,
  priority = false,
}: Readonly<{
  project: ProjectRecord;
  priority?: boolean;
}>) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border-subtle bg-bg-sunken">
      <Image
        alt={project.previewAlt}
        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        height={800}
        priority={priority}
        sizes="(max-width: 767px) 100vw, (max-width: 1200px) 48vw, 640px"
        src={project.previewImage}
        width={1280}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-sunken/70 via-transparent to-transparent"
      />
      <span className="pointer-events-none absolute bottom-3 left-3 rounded-sm border border-border-subtle bg-bg-base/85 px-2.5 py-1 text-[11px] font-medium tracking-wide text-text-secondary">
        {project.previewCaption}
      </span>
    </div>
  );
}
