"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

interface TextRotateProps {
  texts: string[];
  interval?: number;
}

export function TextRotate({ texts, interval = 3000 }: TextRotateProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % texts.length);
    }, interval);
    return () => clearInterval(timer);
  }, [texts.length, interval]);

  return (
    <span className="relative inline-flex h-[1.2em] min-w-[200px] justify-center overflow-hidden md:min-w-[320px]">
      <AnimatePresence mode="wait">
        <motion.span
          key={texts[index]}
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -24, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-gradient"
        >
          {texts[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
