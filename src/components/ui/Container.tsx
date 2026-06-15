import type { HTMLAttributes } from "react";
import { cn } from "@/lib";

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  as?: "div" | "section" | "article";
  narrow?: boolean;
}

export function Container({
  className,
  as: Tag = "div",
  narrow = true,
  ...props
}: ContainerProps) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full px-6 text-center lg:px-8",
        narrow ? "max-w-4xl" : "max-w-6xl",
        className,
      )}
      {...props}
    />
  );
}
