import { ShoppingCart, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface MarketplaceCardProps {
  className?: string;
}

export function MarketplaceCard({ className }: MarketplaceCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/10 bg-white/[0.06] p-4 shadow-lift backdrop-blur-xl",
        className
      )}
    >
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent/15 text-accent">
          <ShoppingCart className="h-4 w-4" />
        </span>
        <p className="text-sm font-semibold text-white">Marketplace</p>
      </div>

      <div className="mt-3.5 flex items-center gap-2">
        {["#0FA3A3", "#D9A441", "#4CAF7D", "#1A3F66"].map((color, i) => (
          <span
            key={i}
            className="h-9 w-9 rounded-lg"
            style={{ backgroundColor: color, opacity: 0.85 - i * 0.1 }}
            aria-hidden="true"
          />
        ))}
      </div>

      <div className="mt-3.5 flex items-center justify-between border-t border-white/8 pt-3">
        <div>
          <p className="text-lg font-bold text-white">128</p>
          <p className="text-[11px] text-white/40">orders today</p>
        </div>
        <span className="flex items-center gap-1 text-[11px] font-medium text-success">
          <TrendingUp className="h-3 w-3" />
          +6.1%
        </span>
      </div>
    </div>
  );
}
