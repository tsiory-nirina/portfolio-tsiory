"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { StarField } from "./StarField";

interface HeroGalaxyProps {
  src: string;
  alt: string;
}

interface OrbitItem {
  label: string;
  angle: number;
}

interface OrbitRingConfig {
  radius: number;
  duration: number;
  reverse?: boolean;
  items: OrbitItem[];
}

const ORBITS: OrbitRingConfig[] = [
  {
    radius: 118,
    duration: 20,
    items: [
      { label: "React", angle: 0 },
      { label: "Figma", angle: 120 },
      { label: "UI/UX", angle: 240 },
    ],
  },
  {
    radius: 155,
    duration: 28,
    reverse: true,
    items: [
      { label: "Next.js", angle: 50 },
      { label: "Branding", angle: 170 },
      { label: "TypeScript", angle: 290 },
    ],
  },
];

const OUTER_RING_RADIUS = 192;

function OrbitRing({
  radius,
  duration,
  reverse,
  items,
}: OrbitRingConfig) {
  const spin = reverse ? -360 : 360;

  return (
    <>
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 rounded-full border border-dashed border-accent/20"
        style={{
          width: radius * 2,
          height: radius * 2,
          marginLeft: -radius,
          marginTop: -radius,
        }}
      />

      <motion.div
        className="absolute left-1/2 top-1/2"
        animate={{ rotate: spin }}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
      >
        {items.map((item) => {
          const endRotate = reverse
            ? -item.angle + 360
            : -item.angle - 360;

          return (
            <div
              key={item.label}
              className="absolute left-0 top-0"
              style={{
                transform: `rotate(${item.angle}deg) translateX(${radius}px)`,
              }}
            >
              <motion.div
                animate={{ rotate: [-item.angle, endRotate] }}
                transition={{
                  duration,
                  repeat: Infinity,
                  ease: "linear",
                  repeatType: "loop",
                }}
              >
                <span className="block whitespace-nowrap rounded-full border border-white/90 bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-text-primary shadow-lg shadow-violet-500/10 backdrop-blur-sm">
                  {item.label}
                </span>
              </motion.div>
            </div>
          );
        })}
      </motion.div>
    </>
  );
}

export function HeroGalaxy({ src, alt }: HeroGalaxyProps) {
  const galaxyRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 18 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 18 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-6, 6]);

  useEffect(() => {
    const galaxy = galaxyRef.current;
    const portrait = portraitRef.current;
    if (!galaxy || !portrait) return;

    const ctx = gsap.context(() => {
      gsap.from(galaxy, {
        scale: 0.75,
        opacity: 0,
        duration: 1.4,
        ease: "power3.out",
      });
      gsap.from(portrait, {
        scale: 0.4,
        opacity: 0,
        duration: 1,
        delay: 0.35,
        ease: "back.out(1.6)",
      });
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouseX.set((e.clientX - window.innerWidth / 2) / window.innerWidth);
      mouseY.set((e.clientY - window.innerHeight / 2) / window.innerHeight);
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY]);

  return (
    <div className="relative mx-auto mb-4 flex h-[min(92vw,440px)] w-[min(92vw,440px)] items-center justify-center md:mb-6 md:h-[460px] md:w-[460px]">
      <StarField />

      <div className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-br from-violet-300/35 via-fuchsia-200/15 to-indigo-300/30 blur-3xl" />

      <motion.div
        ref={galaxyRef}
        style={{ rotateX, rotateY, transformPerspective: 1000 }}
        className="relative flex h-full w-full items-center justify-center"
      >
        {ORBITS.map((orbit) => (
          <OrbitRing key={orbit.radius} {...orbit} />
        ))}

        {/* Anneau extérieur décoratif */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 rounded-full border border-dashed border-accent/15"
          style={{
            width: OUTER_RING_RADIUS * 2,
            height: OUTER_RING_RADIUS * 2,
            marginLeft: -OUTER_RING_RADIUS,
            marginTop: -OUTER_RING_RADIUS,
          }}
        />

        <motion.div
          ref={portraitRef}
          className="relative z-10 size-[7.5rem] md:size-40"
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="absolute -inset-5 rounded-full bg-gradient-to-br from-violet-400/45 to-rose-300/35 blur-2xl" />
          <div className="relative h-full w-full overflow-hidden rounded-full border-[3px] border-white shadow-2xl shadow-violet-400/25">
            <Image
              src={src}
              alt={alt}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 120px, 160px"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* CODE & DESIGN — fixes, horizontaux gauche / droite */}
      <span className="absolute top-1/2 left-0 z-20 -translate-y-1/2 text-[11px] font-bold tracking-[0.35em] text-violet-500 uppercase">
        Dev
      </span>
      <span className="absolute top-1/2 right-0 z-20 -translate-y-1/2 text-[11px] font-bold tracking-[0.35em] text-rose-400 uppercase">
        Design
      </span>
    </div>
  );
}
