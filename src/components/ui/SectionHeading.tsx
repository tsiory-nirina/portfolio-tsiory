import type { HTMLAttributes } from "react";
import { cn } from "@/lib";

interface SectionHeadingProps extends HTMLAttributes<HTMLDivElement> {
  label: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({
  className,
  label,
  title,
  subtitle,
  ...props
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 text-center md:mb-16", className)} {...props}>
      <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-accent uppercase">
        {label}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-text-secondary md:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
