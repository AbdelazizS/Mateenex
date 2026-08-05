import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface MarqueeProps {
  items: ReactNode[];
  className?: string;
  itemClassName?: string;
}

export function Marquee({ items, className, itemClassName }: MarqueeProps) {
  return (
    <div
      className={cn(
        "group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]",
        className
      )}
    >
      {[0, 1].map((setIndex) => (
        <div
          key={setIndex}
          aria-hidden={setIndex === 1}
          className="flex min-w-full shrink-0 animate-marquee items-center justify-around gap-16 group-hover:[animation-play-state:paused]"
        >
          {items.map((item, i) => (
            <div key={i} className={cn("shrink-0", itemClassName)}>
              {item}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
