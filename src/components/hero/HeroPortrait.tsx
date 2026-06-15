"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";

interface HeroPortraitProps {
  src: string;
  alt: string;
}

const floatingTags = [
  { label: "React", side: "left", top: "12%", delay: 0 },
  { label: "Figma", side: "right", top: "18%", delay: 0.4 },
  { label: "UI/UX", side: "left", top: "72%", delay: 0.8 },
  { label: "Next.js", side: "right", top: "65%", delay: 0.2 },
  { label: "Branding", side: "left", top: "42%", delay: 0.6 },
  { label: "TypeScript", side: "right", top: "42%", delay: 1 },
];

export function HeroPortrait({ src, alt }: HeroPortraitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 20 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-6, 6]);

  useEffect(() => {
    const el = containerRef.current;
    const ring = ringRef.current;
    if (!el || !ring) return;

    const ctx = gsap.context(() => {
      gsap.from(el, {
        scale: 0.85,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
      });
      gsap.from(ring, {
        scale: 0.9,
        opacity: 0,
        rotation: -30,
        duration: 1.4,
        delay: 0.2,
        ease: "power3.out",
      });
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mouseX.set((e.clientX - cx) / window.innerWidth);
      mouseY.set((e.clientY - cy) / window.innerHeight);
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY]);

  return (
    <div className="relative mx-auto mb-10 h-72 w-72 md:mb-12 md:h-80 md:w-80">
      {/* Anneau rotatif */}
      <div
        ref={ringRef}
        className="animate-rotate-slow absolute -inset-4 rounded-full border border-dashed border-accent/30"
      />
      <div className="animate-rotate-slow absolute -inset-8 rounded-full border border-accent/10 [animation-direction:reverse] [animation-duration:24s]" />

      {/* Labels deux mondes */}
      <span className="absolute top-1/2 -left-2 z-10 -translate-y-1/2 -rotate-90 text-[10px] font-bold tracking-[0.3em] text-violet-500 uppercase md:-left-6">
        Code
      </span>
      <span className="absolute top-1/2 -right-2 z-10 -translate-y-1/2 rotate-90 text-[10px] font-bold tracking-[0.3em] text-rose-400 uppercase md:-right-6">
        Design
      </span>

      {/* Tags flottants */}
      {floatingTags.map((tag) => (
        <motion.span
          key={tag.label}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 + tag.delay, duration: 0.5 }}
          className={`animate-float absolute z-20 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-text-primary shadow-md backdrop-blur-sm ${
            tag.side === "left" ? "left-0 -translate-x-1/3" : "right-0 translate-x-1/3"
          }`}
          style={{ top: tag.top, animationDelay: `${tag.delay}s` }}
        >
          {tag.label}
        </motion.span>
      ))}

      {/* Portrait */}
      <motion.div
        ref={containerRef}
        style={{ rotateX, rotateY, transformPerspective: 800 }}
        className="relative h-full w-full"
      >
        <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-violet-400/40 via-transparent to-rose-300/40 blur-xl" />
        <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-white shadow-2xl shadow-accent/10">
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 288px, 320px"
          />
        </div>
      </motion.div>
    </div>
  );
}
