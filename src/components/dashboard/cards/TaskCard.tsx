import { CheckSquare, Square } from "lucide-react";
import { cn } from "@/lib/utils";

interface TaskCardProps {
  className?: string;
}

const tasks = [
  { label: "Deploy staging build", done: true },
  { label: "Review API contracts", done: true },
  { label: "QA payment flow", done: false },
];

export function TaskCard({ className }: TaskCardProps) {
  const doneCount = tasks.filter((t) => t.done).length;

  return (
    <div
      className={cn(
        "rounded-2xl border border-white/10 bg-white/[0.06] p-4 shadow-lift backdrop-blur-xl",
        className
      )}
    >
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-white">Sprint Tasks</p>
        <span className="text-[11px] font-medium text-white/40">
          {doneCount}/{tasks.length}
        </span>
      </div>

      <ul className="mt-3 space-y-2">
        {tasks.map((task) => (
          <li key={task.label} className="flex items-center gap-2 text-xs">
            {task.done ? (
              <CheckSquare className="h-3.5 w-3.5 shrink-0 text-secondary" />
            ) : (
              <Square className="h-3.5 w-3.5 shrink-0 text-white/30" />
            )}
            <span className={cn(task.done ? "text-white/40 line-through" : "text-white/70")}>
              {task.label}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/8">
        <div
          className="h-full rounded-full bg-secondary"
          style={{ width: `${(doneCount / tasks.length) * 100}%` }}
        />
      </div>
    </div>
  );
}
