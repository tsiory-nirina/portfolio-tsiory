"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import type { DesignItem } from "@/types";
import { DesignPreview } from "@/components/common/DesignPreview";
import { Badge } from "@/components/ui";
import { cn } from "@/lib";

interface DesignModalProps {
  item: DesignItem | null;
  onClose: () => void;
}

export function DesignModal({ item, onClose }: DesignModalProps) {
  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-text-primary/20 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
          >
            <div className="relative h-56 overflow-hidden">
              <DesignPreview
                item={item}
                className="static h-full w-full"
                iconClassName="h-auto w-[32%] max-w-[120px] object-contain"
                wordmarkClassName="h-auto w-[44%] max-w-[160px] object-contain"
              />
              {!item.previewImages?.length && (
                <div
                  className={cn(
                    "absolute inset-0 flex items-end justify-center bg-gradient-to-br p-6",
                    item.gradient,
                  )}
                >
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                </div>
              )}
              <button
                type="button"
                onClick={onClose}
                className="absolute top-4 right-4 z-10 rounded-full bg-white/80 p-2 text-text-primary shadow-sm"
                aria-label="Fermer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 text-center">
              <h3 className="text-lg font-semibold text-text-primary">
                {item.title}
              </h3>
              <Badge className="mt-3">{item.category}</Badge>
              <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                {item.description}
              </p>

              {item.galleryImages && item.galleryImages.length > 0 && (
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {item.galleryImages.map((src) => (
                    <div
                      key={src}
                      className={cn(
                        "relative flex aspect-square items-center justify-center overflow-hidden rounded-xl",
                        item.imageBg ?? "bg-black",
                      )}
                    >
                      <Image
                        src={src}
                        alt=""
                        fill
                        className="object-contain p-2"
                        sizes="120px"
                      />
                    </div>
                  ))}
                </div>
              )}

              <p className="mt-4 text-xs text-accent">{item.year}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
