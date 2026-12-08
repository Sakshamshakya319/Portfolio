import Image from "next/image";
import type { ProjectRecord } from "@/features/projects/data/projects";

/**
 * Proportionate 16:10 visual showcase container rendering each project's
 * verified interface screenshot or conceptual design screen with crisp light/dark framing.
 */
export function ProjectPreviewArtwork({
  project,
  priority = false,
}: Readonly<{
  project: ProjectRecord;
  priority?: boolean;
}>) {
  return (
    <div className="editorial-card-shadow relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-border-default bg-bg-sunken transition-shadow duration-300">
      <Image
        alt={project.previewAlt}
        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
        height={800}
        priority={priority}
        sizes="(max-width: 767px) 100vw, (max-width: 1200px) 48vw, 720px"
        src={project.previewImage}
        width={1280}
      />
      <span className="pointer-events-none absolute bottom-3 left-3 rounded-sm border border-border-default bg-bg-surface/94 px-2.5 py-1 text-[11px] font-medium tracking-wide text-text-primary backdrop-blur-xs">
        {project.previewCaption}
      </span>
    </div>
  );
}
