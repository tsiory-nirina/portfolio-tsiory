"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { designs, designFilters } from "@/data";
import type { DesignCategory, DesignItem } from "@/types";
import { DesignModal } from "@/components/common/DesignModal";
import { DesignPreview } from "@/components/common/DesignPreview";
import { FadeIn } from "@/components/common/FadeIn";
import { Container, Section, SectionHeading } from "@/components/ui";
import { cn } from "@/lib";

const aspectClasses = {
  square: "aspect-square",
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
};

export function DesignShowcase() {
  const [filter, setFilter] = useState<DesignCategory | "all">("all");
  const [selected, setSelected] = useState<DesignItem | null>(null);

  const filtered =
    filter === "all"
      ? designs.slice(0, 6)
      : designs.filter((d) => d.category === filter).slice(0, 6);

  return (
    <Section id="design" aria-label="Créations visuelles" className="bg-bg-secondary/40">
      <Container narrow={false} className="max-w-4xl">
        <FadeIn>
          <SectionHeading
            label="Design"
            title="Créations visuelles"
            subtitle="Logos, branding, affiches et packaging."
          />
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="mb-8 flex flex-wrap justify-center gap-2">
            {designFilters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.value)}
                className={cn(
                  "rounded-full px-4 py-1.5 text-sm font-medium transition-all",
                  filter === f.value
                    ? "bg-accent text-white shadow-md"
                    : "bg-white text-text-secondary hover:text-accent",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </FadeIn>

        <div className="masonry-grid">
          {filtered.map((item, index) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelected(item)}
              className={cn(
                "masonry-item group relative w-full cursor-pointer overflow-hidden rounded-2xl shadow-sm transition-shadow hover:shadow-lg",
                aspectClasses[item.aspectRatio],
              )}
            >
              <DesignPreview item={item} />
              <div className="absolute inset-0 flex items-end justify-center bg-black/0 p-4 transition-colors group-hover:bg-black/20">
                <p className="text-sm font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                  {item.title}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </Container>

      <DesignModal item={selected} onClose={() => setSelected(null)} />
    </Section>
  );
}
