import type { HTMLAttributes } from "react";
import { cn } from "@/lib";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  glow?: boolean;
}

export function Card({ className, glow, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "glass rounded-2xl p-6 transition-all duration-300 hover:border-accent/30",
        glow && "hover:glow-accent",
        className,
      )}
      {...props}
    />
  );
}
