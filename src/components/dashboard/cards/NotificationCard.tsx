import { Bell } from "lucide-react";
import { cn } from "@/lib/utils";

interface NotificationCardProps {
  title?: string;
  subtitle?: string;
  time?: string;
  className?: string;
}

export function NotificationCard({
  title = "New order received",
  subtitle = "Marketplace",
  time = "2 min ago",
  className,
}: NotificationCardProps) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-3.5 shadow-lift backdrop-blur-xl",
        className
      )}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-success/15 text-success">
        <Bell className="h-4 w-4" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold leading-snug text-white">{title}</p>
        <p className="mt-0.5 truncate text-[11px] text-white/45">
          {subtitle} <span className="text-white/25">·</span> {time}
        </p>
      </div>
    </div>
  );
}
