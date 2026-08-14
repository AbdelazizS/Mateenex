import { cn } from "@/lib/utils";

interface ActivityFeedCardProps {
  className?: string;
}

const activity = [
  { initials: "SN", action: "Sara approved a proposal", time: "5m" },
  { initials: "OF", action: "Omar closed a deal", time: "22m" },
  { initials: "LH", action: "Layla onboarded a client", time: "1h" },
];

export function ActivityFeedCard({ className }: ActivityFeedCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/10 bg-white/[0.06] p-4 shadow-lift backdrop-blur-xl",
        className
      )}
    >
      <p className="text-sm font-semibold text-white">Recent Activity</p>
      <ul className="mt-3 space-y-3">
        {activity.map((item) => (
          <li key={item.action} className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-light text-[10px] font-semibold text-white">
              {item.initials}
            </span>
            <span className="min-w-0 flex-1 truncate text-xs text-white/65">{item.action}</span>
            <span className="shrink-0 text-[10px] text-white/35">{item.time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
