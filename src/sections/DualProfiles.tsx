"use client";

import { Code2, Download, Palette } from "lucide-react";
import { profileWorlds } from "@/data";
import { FadeIn } from "@/components/common/FadeIn";
import { Badge, Container, Section, SectionHeading } from "@/components/ui";
import { cn } from "@/lib";

const icons = {
  dev: Code2,
  design: Palette,
} as const;

export function DualProfiles() {
  return (
    <Section id="profils" aria-label="Mes deux profils" className="bg-bg-secondary/60">
      <Container narrow={false} className="max-w-5xl">
        <FadeIn>
          <SectionHeading
            label="Deux mondes"
            title="Dev & Design"
            subtitle="Deux expertises, une seule vision — sans compromis sur la qualité."
          />
        </FadeIn>

        <div className="grid gap-8 md:grid-cols-2">
          {profileWorlds.map((world, index) => {
            const Icon = icons[world.id];
            return (
              <FadeIn key={world.id} delay={index * 0.15}>
                <article
                  className={cn(
                    "group relative overflow-hidden rounded-3xl border-2 bg-white p-8 text-center transition-all duration-500 hover:-translate-y-1 hover:shadow-xl",
                    world.borderClass,
                  )}
                >
                  <div
                    className={cn(
                      "mx-auto mb-6 flex size-20 items-center justify-center rounded-2xl bg-gradient-to-br transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3",
                      world.accentClass,
                    )}
                  >
                    <Icon size={36} className="text-accent" />
                  </div>

                  <p className="text-xs font-semibold tracking-widest text-accent uppercase">
                    {world.subtitle}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-text-primary">
                    {world.title}
                  </h3>
                  <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-text-secondary">
                    {world.description}
                  </p>

                  <div className="mt-5 flex flex-wrap justify-center gap-2">
                    {world.skills.map((skill) => (
                      <Badge key={skill}>{skill}</Badge>
                    ))}
                  </div>

                  <a
                    href={world.cvUrl}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-light"
                  >
                    <Download size={14} />
                    {world.cvLabel}
                  </a>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
