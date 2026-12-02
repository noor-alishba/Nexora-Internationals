import Image from "next/image";
import type { Project } from "@/data/projects";
import ProjectVisual from "@/components/cards/ProjectVisual";
import { cn } from "@/lib/utils";

/** Long web-page screenshots (UI/UX projects) read best from the top; product shots from the centre. */
export const isScreenshot = (p: Project) => p.kind === "client" && (!p.service || p.service === "UI/UX Design");

/**
 * A project's preview: its real cover image when it has one (client UI/UX projects),
 * otherwise the SVG illustration drawn from what the repository does (GitHub projects).
 * The parent must be `relative` with a set aspect ratio.
 */
export default function ProjectMedia({
  project,
  sizes = "(min-width: 1024px) 620px, 92vw",
  priority,
  className,
}: {
  project: Project;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  if (project.cover) {
    return (
      <Image
        src={project.cover.src}
        alt={project.cover.alt}
        fill
        sizes={sizes}
        priority={priority}
        draggable={false}
        className={cn("object-cover", isScreenshot(project) ? "object-top" : "object-center", className)}
      />
    );
  }
  return <ProjectVisual project={project} className={className} />;
}
