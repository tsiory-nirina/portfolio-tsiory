"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, Download, Sparkles } from "lucide-react";
import gsap from "gsap";
import { profile } from "@/data";
import { ParallaxBackground } from "@/components/common/ParallaxBackground";
import { TextRotate } from "@/components/common/TextRotate";
import { HeroGalaxy } from "@/components/hero/HeroGalaxy";
import { Container, Section, buttonClassName } from "@/components/ui";

export function Hero() {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-text]", {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        delay: 0.8,
        ease: "power3.out",
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <Section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden pt-14"
      aria-label="Accueil"
    >
      <ParallaxBackground />

      <Container className="relative flex flex-col items-center">
        <HeroGalaxy src={profile.avatar} alt={profile.fullName} />

        <div ref={contentRef} className="text-center">
          <p
            data-hero-text
            className="mb-3 flex items-center justify-center gap-2 text-xs font-medium tracking-[0.25em] text-accent uppercase"
          >
            <Sparkles size={14} />
            Portfolio créatif
            <Sparkles size={14} />
          </p>

          <h1
            data-hero-text
            className="text-4xl leading-tight font-bold tracking-tight md:text-6xl"
          >
            <span className="text-gradient">{profile.name}</span>
            <br />
            <span className="text-text-primary">Nirina Randrianarison</span>
          </h1>

          <div
            data-hero-text
            className="mt-4 flex justify-center text-xl font-medium md:text-2xl"
          >
            <TextRotate texts={profile.animatedTitles} />
          </div>

          <p
            data-hero-text
            className="mx-auto mt-5 max-w-md text-base leading-relaxed text-text-secondary md:text-lg"
          >
            {profile.tagline}
          </p>

          <div
            data-hero-text
            className="mt-8 flex flex-wrap justify-center gap-3"
          >
            <a href="#projects" className={buttonClassName("primary")}>
              Voir le dev
            </a>
            <a href="#profils" className={buttonClassName("secondary")}>
              Mes deux mondes
            </a>
            <a href={profile.resumeDevUrl} className={buttonClassName("ghost")}>
              <Download size={16} />
              CV
            </a>
          </div>
        </div>

        <a
          href="#profils"
          className="mt-10 inline-flex flex-col items-center gap-1 text-text-secondary/60 transition-colors hover:text-accent"
          aria-label="Défiler"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <ArrowDown size={16} className="animate-bounce" />
        </a>
      </Container>
    </Section>
  );
}
