"use client";

import { navigation } from "@/data";
import { cn } from "@/lib";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  activeSection: string;
}

export function MobileNav({ open, onClose, activeSection }: MobileNavProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 top-14 z-40 bg-bg-primary/95 backdrop-blur-xl md:hidden">
      <nav className="flex flex-col items-center gap-2 p-8">
        {navigation.map((item) => {
          const id = item.href.replace("#", "");
          return (
            <a
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                "w-full max-w-xs rounded-full px-6 py-3 text-center text-base font-medium",
                activeSection === id
                  ? "bg-accent-soft text-accent"
                  : "text-text-secondary hover:bg-white",
              )}
            >
              {item.label}
            </a>
          );
        })}
      </nav>
    </div>
  );
}
