"use client";

import {
  Code,
  Compass,
  Layout,
  Palette,
  Rocket,
  Search,
} from "lucide-react";
import { processSteps } from "@/data";
import { FadeIn } from "@/components/common/FadeIn";
import { Container, Section, SectionHeading } from "@/components/ui";

const iconMap = {
  compass: Compass,
  search: Search,
  layout: Layout,
  palette: Palette,
  code: Code,
  rocket: Rocket,
} as const;

export function Process() {
  return (
    <Section id="process" aria-label="Processus" className="bg-bg-secondary/30">
      <Container>
        <FadeIn>
          <SectionHeading
            label="Processus"
            title="Ma méthode de travail"
            subtitle="Une approche structurée pour transformer chaque idée en produit abouti."
            align="center"
          />
        </FadeIn>

        <div className="relative">
          <div className="absolute top-0 left-8 hidden h-full w-px bg-gradient-to-b from-accent via-accent/50 to-transparent md:left-1/2 md:block md:-translate-x-px" />

          <div className="space-y-12 md:space-y-0">
            {processSteps.map((step, index) => {
              const Icon = iconMap[step.icon as keyof typeof iconMap] ?? Compass;
              const isEven = index % 2 === 0;

              return (
                <FadeIn key={step.id} delay={index * 0.1}>
                  <div
                    className={`relative flex flex-col gap-6 md:flex-row md:items-center md:gap-12 ${
                      isEven ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    <div className={`flex-1 ${isEven ? "md:text-right" : ""}`}>
                      <div
                        className={`glass rounded-2xl p-8 transition-all duration-300 hover:border-accent/30 ${
                          isEven ? "md:ml-auto md:max-w-md" : "md:max-w-md"
                        }`}
                      >
                        <span className="font-mono text-sm text-accent">
                          0{step.id}
                        </span>
                        <h3 className="mt-2 text-xl font-semibold text-text-primary">
                          {step.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                          {step.description}
                        </p>
                      </div>
                    </div>

                    <div className="relative z-10 flex items-center justify-center md:absolute md:left-1/2 md:-translate-x-1/2">
                      <div className="flex size-16 items-center justify-center rounded-2xl border border-accent/30 bg-bg-primary text-accent shadow-lg shadow-accent/10">
                        <Icon size={24} />
                      </div>
                    </div>

                    <div className="hidden flex-1 md:block" />
                  </div>

                  {index < processSteps.length - 1 && (
                    <div className="hidden h-16 md:block" />
                  )}
                </FadeIn>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
