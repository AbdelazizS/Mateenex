import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoMarkProps {
  className?: string;
  size?: number;
}

export function LogoMark({ className, size = 96 }: LogoMarkProps) {
  return (
    <Image
      src="/brand/logo-mark.png"
      alt=""
      width={size}
      height={size}
      priority
      className={cn("h-9 w-9 object-contain", className)}
      aria-hidden="true"
    />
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
