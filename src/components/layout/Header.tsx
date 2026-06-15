"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navigation } from "@/data";
import { SITE_SHORT_NAME } from "@/lib";
import { cn } from "@/lib";
import { useActiveSection, useMediaQuery } from "@/hooks";
import { MobileNav } from "./MobileNav";

const sectionIds = ["hero", ...navigation.map((item) => item.href.replace("#", ""))];

export function Header() {
  const activeSection = useActiveSection(sectionIds);
  const isMobile = useMediaQuery("(max-width: 768px)");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-bg-primary/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-6">
        <a
          href="#hero"
          className="text-base font-bold tracking-tight text-text-primary"
        >
          {SITE_SHORT_NAME}
          <span className="text-accent">.</span>
        </a>

        {isMobile ? (
          <>
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded-full p-2 text-text-secondary hover:bg-accent-soft/50"
              aria-label={menuOpen ? "Fermer" : "Menu"}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
            <MobileNav
              open={menuOpen}
              onClose={() => setMenuOpen(false)}
              activeSection={activeSection}
            />
          </>
        ) : (
          <nav className="flex items-center gap-1" aria-label="Navigation">
            {navigation.map((item) => {
              const id = item.href.replace("#", "");
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                    activeSection === id
                      ? "bg-accent-soft text-accent"
                      : "text-text-secondary hover:text-accent",
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
