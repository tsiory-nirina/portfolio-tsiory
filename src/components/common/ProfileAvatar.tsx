"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib";

interface ProfileAvatarProps {
  src?: string;
  alt: string;
  className?: string;
}

function Placeholder({ alt }: { alt: string }) {
  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-accent/25 via-bg-secondary to-indigo-900/40"
      role="img"
      aria-label={alt}
    >
      <span className="text-7xl font-bold text-accent/50">TN</span>
      <span className="mt-2 text-xs tracking-widest text-text-secondary uppercase">
        Photo pro
      </span>
    </div>
  );
}

export function ProfileAvatar({ src, alt, className }: ProfileAvatarProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(src) && !imageFailed;

  return (
    <div
      className={cn(
        "relative aspect-[3/4] overflow-hidden rounded-2xl border border-border glass",
        className,
      )}
    >
      {showImage ? (
        <Image
          src={src!}
          alt={alt}
          fill
          className="object-cover"
          priority
          sizes="(max-width: 768px) 100vw, 400px"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <Placeholder alt={alt} />
      )}
    </div>
  );
}
