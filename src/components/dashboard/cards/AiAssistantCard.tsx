import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface AiAssistantCardProps {
  className?: string;
}

export function AiAssistantCard({ className }: AiAssistantCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/10 bg-white/[0.06] p-4 shadow-lift backdrop-blur-xl",
        className
      )}
    >
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-secondary to-secondary-light text-white">
          <Sparkles className="h-4 w-4" />
        </span>
        <div>
          <p className="text-sm font-semibold text-white">AI Assistant</p>
          <p className="text-[10px] text-white/40">Online</p>
        </div>
      </div>

      <div className="mt-3.5 rounded-xl rounded-tl-sm bg-white/8 p-3 text-xs leading-relaxed text-white/75">
        Revenue is up 12.4% this month — mostly driven by the marketplace channel.
      </div>

      <div className="mt-2.5 flex items-center gap-1 pl-1">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 animate-pulse rounded-full bg-white/40"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
}
