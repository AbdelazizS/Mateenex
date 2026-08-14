import { TrendingUp } from "lucide-react";
import { MiniLineChart } from "@/components/dashboard/mini-chart";
import { CountUpOnView } from "@/components/motion/count-up";
import { cn } from "@/lib/utils";

interface AnalyticsCardProps {
  className?: string;
}

const points = [12, 18, 15, 24, 21, 30, 27, 36, 33, 41];

export function AnalyticsCard({ className }: AnalyticsCardProps) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-white/10 bg-white/[0.05] p-5 shadow-lift backdrop-blur-xl",
        className
      )}
    >
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-white/50">Total Revenue</p>
        <span className="flex items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 text-[11px] font-medium text-success">
          <TrendingUp className="h-3 w-3" />
          +12.4%
        </span>
      </div>
      <p className="mt-2 text-2xl font-bold text-white sm:text-3xl">
        AED <CountUpOnView end={842200} duration={2.4} />
      </p>
      <p className="mt-0.5 text-[11px] text-white/40">vs. AED 748,300 last month</p>
      <div className="mt-4">
        <MiniLineChart points={points} stroke="#0FA3A3" height={56} width={260} />
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-3">
        <div className="flex -space-x-2">
          {["bg-secondary", "bg-accent", "bg-primary-light"].map((c, i) => (
            <span
              key={i}
              className={cn("h-6 w-6 rounded-full border-2 border-primary-dark", c)}
              aria-hidden="true"
            />
          ))}
        </div>
        <p className="text-[11px] text-white/40">Updated just now</p>
      </div>
    </div>
  );
}
