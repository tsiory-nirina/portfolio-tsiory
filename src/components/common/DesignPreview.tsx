import Image from "next/image";
import type { DesignItem } from "@/types";
import { cn } from "@/lib";

interface DesignPreviewProps {
  item: DesignItem;
  className?: string;
  iconClassName?: string;
  wordmarkClassName?: string;
}

export function DesignPreview({
  item,
  className,
  iconClassName = "h-auto w-[38%] max-w-[140px] object-contain",
  wordmarkClassName = "h-auto w-[52%] max-w-[180px] object-contain",
}: DesignPreviewProps) {
  if (item.previewImages?.length) {
    const [icon, wordmark] = item.previewImages;

    return (
      <div
        className={cn(
          "absolute inset-0 flex flex-col items-center justify-center gap-2 transition-transform duration-500 group-hover:scale-105",
          item.imageBg ?? "bg-black",
          className,
        )}
      >
        {icon && (
          <Image
            src={icon}
            alt=""
            width={140}
            height={140}
            className={iconClassName}
          />
        )}
        {wordmark && (
          <Image
            src={wordmark}
            alt=""
            width={180}
            height={48}
            className={wordmarkClassName}
          />
        )}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "absolute inset-0 bg-gradient-to-br transition-transform duration-500 group-hover:scale-105",
        item.gradient,
        className,
      )}
    />
  );
}
