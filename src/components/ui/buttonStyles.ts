import { cn } from "@/lib";

const variants = {
  primary:
    "bg-accent text-white hover:bg-accent-light shadow-md shadow-accent/20 hover:shadow-lg hover:shadow-accent/25",
  secondary:
    "glass text-text-primary hover:border-accent/30 hover:bg-accent-soft/50",
  ghost: "text-text-secondary hover:text-accent hover:bg-accent-soft/40",
  outline:
    "border border-accent/40 text-accent hover:bg-accent-soft/60",
} as const;

export type ButtonVariant = keyof typeof variants;

export function buttonClassName(
  variant: ButtonVariant = "primary",
  className?: string,
) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    className,
  );
}
