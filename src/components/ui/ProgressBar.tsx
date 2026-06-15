"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib";

interface ProgressBarProps {
  label: string;
  value: number;
  delay?: number;
}

export function ProgressBar({ label, value, delay = 0 }: ProgressBarProps) {
  return (
    <div className="group">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm font-medium text-text-primary transition-colors group-hover:text-accent">
          {label}
        </span>
        <span className="text-xs font-mono text-text-secondary">{value}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-bg-secondary">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-accent to-accent-light"
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
        />
      </div>
    </div>
  );
}
