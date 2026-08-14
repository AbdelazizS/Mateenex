import { Users2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface CrmCardProps {
  className?: string;
}

const stages = [
  { label: "New Leads", count: 18, tone: "bg-secondary" },
  { label: "In Progress", count: 9, tone: "bg-accent" },
  { label: "Won", count: 24, tone: "bg-success" },
];

export function CrmCard({ className }: CrmCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/10 bg-white/[0.06] p-4 shadow-lift backdrop-blur-xl",
        className
      )}
    >
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-secondary/15 text-secondary-light">
          <Users2 className="h-4 w-4" />
        </span>
        <p className="text-sm font-semibold text-white">CRM Pipeline</p>
      </div>

      <ul className="mt-3.5 space-y-2.5">
        {stages.map((stage) => (
          <li key={stage.label} className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-2 text-white/60">
              <span className={cn("h-1.5 w-1.5 rounded-full", stage.tone)} />
              {stage.label}
            </span>
            <span className="font-semibold text-white">{stage.count}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
