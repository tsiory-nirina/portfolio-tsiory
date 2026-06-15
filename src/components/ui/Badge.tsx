import type { HTMLAttributes } from "react";
import { cn } from "@/lib";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {}

export function Badge({ className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
