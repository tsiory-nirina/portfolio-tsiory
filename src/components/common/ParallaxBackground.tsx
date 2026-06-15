"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function ParallaxBackground() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const blobs = el.querySelectorAll("[data-blob]");

    const ctx = gsap.context(() => {
      blobs.forEach((blob, i) => {
        gsap.to(blob, {
          y: i % 2 === 0 ? -50 : 35,
          x: i % 2 === 0 ? 40 : -30,
          scale: 1.1,
          duration: 8 + i * 2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        data-blob
        className="absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-violet-200/50 blur-[100px]"
      />
      <div
        data-blob
        className="absolute top-1/3 -right-32 h-80 w-80 rounded-full bg-fuchsia-200/40 blur-[80px]"
      />
      <div
        data-blob
        className="absolute -bottom-20 -left-24 h-72 w-72 rounded-full bg-indigo-200/45 blur-[80px]"
      />
      <div
        data-blob
        className="absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-100/30 blur-[60px]"
      />
    </div>
  );
}
