import type { HTMLAttributes } from "react";
import { cn } from "@/lib";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  id: string;
}

export function Section({ className, id, children, ...props }: SectionProps) {
  return (
    <section
      id={id}
      className={cn("relative py-24 md:py-32", className)}
      {...props}
    >
      {children}
    </section>
  );
}
