import Image from "next/image";
import type { Project } from "@/lib/projects";

export default function ProjectMedia({ project, sizes, priority }: { project: Project; sizes: string; priority?: boolean }) {
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-line bg-ink">
      {project.video ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={project.video.src}
          title={project.video.title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : project.image ? (
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes={sizes}
          priority={priority}
          className={project.image.fit === "contain" ? "object-contain p-6" : `object-cover ${project.image.position ?? ""}`}
        />
      ) : null}
    </div>
  );
}
