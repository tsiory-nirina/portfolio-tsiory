import Image from "next/image";
import type { Project } from "@/types";
import { cn } from "@/lib";

interface ProjectCoverProps {
  project: Project;
  className?: string;
  imageClassName?: string;
  overlay?: "none" | "bottom";
  children?: React.ReactNode;
}

export function ProjectCover({
  project,
  className,
  imageClassName,
  overlay = "none",
  children,
}: ProjectCoverProps) {
  return (
    <div
      className={cn(
        "group/cover relative overflow-hidden bg-bg-secondary",
        className,
      )}
    >
      {project.coverImage ? (
        <>
          <div
            className={cn(
              "absolute inset-0 transition-transform duration-700 ease-out",
              "group-hover/cover:scale-[1.06] group-hover:scale-[1.06]",
            )}
          >
            <div
              className={cn(
                "absolute -inset-[4%] animate-cover-drift",
                "group-hover/cover:[animation-play-state:paused] group-hover:[animation-play-state:paused]",
              )}
            >
              <Image
                src={project.coverImage}
                alt={`Aperçu du site ${project.title}`}
                fill
                className={cn("object-cover object-top", imageClassName)}
                sizes="(max-width: 768px) 100vw, 768px"
                priority={project.slug === "sv-pressing"}
              />
            </div>
          </div>
          {overlay === "bottom" && (
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          )}
        </>
      ) : (
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-br",
            project.coverGradient,
          )}
        />
      )}

      {children}
    </div>
  );
}
