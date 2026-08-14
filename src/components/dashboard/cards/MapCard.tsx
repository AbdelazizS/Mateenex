import { MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

interface MapCardProps {
  className?: string;
}

const pins = [
  { x: "32%", y: "38%", active: true },
  { x: "62%", y: "58%", active: false },
  { x: "48%", y: "72%", active: false },
];

export function MapCard({ className }: MapCardProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] p-4 shadow-lift backdrop-blur-xl",
        className
      )}
    >
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/20 text-secondary-light">
          <MapPin className="h-4 w-4" />
        </span>
        <p className="text-sm font-semibold text-white">Dubai, UAE</p>
      </div>

      <div className="relative mt-3 h-24 w-full overflow-hidden rounded-xl bg-primary/40">
        <svg className="absolute inset-0 h-full w-full opacity-30" aria-hidden="true">
          <pattern id="map-dots" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1" fill="white" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#map-dots)" />
        </svg>
        {pins.map((pin, i) => (
          <span
            key={i}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: pin.x, top: pin.y }}
          >
            {pin.active && (
              <span className="absolute inset-0 -m-1.5 animate-ping rounded-full bg-accent/50" />
            )}
            <span
              className={cn(
                "relative block h-2 w-2 rounded-full",
                pin.active ? "bg-accent" : "bg-white/40"
              )}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
