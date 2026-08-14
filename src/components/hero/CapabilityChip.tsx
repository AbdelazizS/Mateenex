import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface CapabilityChipProps {
  icon: LucideIcon;
  label: string;
  className?: string;
}

export function CapabilityChip({ icon: Icon, label, className }: CapabilityChipProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 shadow-lift backdrop-blur-xl",
        className
      )}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-secondary/15 text-secondary-light">
        <Icon className="h-4 w-4" />
      </span>
      <span className="text-xs font-semibold text-white">{label}</span>
    </div>
  );
}
