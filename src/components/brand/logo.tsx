import { cn } from "@/lib/utils";

interface LogoMarkProps {
  className?: string;
}

export function LogoMark({ className }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      className={cn("h-9 w-9", className)}
      aria-hidden="true"
    >
      <rect x="0.5" y="0.5" width="43" height="43" rx="11" className="fill-primary" />
      <path
        d="M11 30V14L22 24.5L33 14V30"
        stroke="white"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="22" cy="24.5" r="2.4" className="fill-accent" />
    </svg>
  );
}

interface LogoProps {
  className?: string;
  markClassName?: string;
  wordmarkClassName?: string;
  theme?: "light" | "dark";
}

export function Logo({ className, markClassName, wordmarkClassName, theme = "dark" }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className={markClassName} />
      <span
        className={cn(
          "text-lg font-bold tracking-tight",
          theme === "dark" ? "text-primary" : "text-white",
          wordmarkClassName
        )}
      >
        Mateenex
      </span>
    </span>
  );
}
