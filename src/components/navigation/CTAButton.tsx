"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { DURATION, EASE_MICRO } from "@/lib/motion-tokens";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n-config";

interface CTAButtonProps {
  href: string;
  label: string;
  className?: string;
  size?: "default" | "lg";
  lang?: Locale;
}

// Deliberately restrained: stable gold fill, no color shift, no gradient
// sweep, no glow. Only a shadow refinement, a 1px lift, the arrow sliding,
// and a press — calm rather than busy.
export function CTAButton({ href, label, className, size = "default", lang = "en" }: CTAButtonProps) {
  const isRtl = lang === "ar";
  const hoverX = isRtl ? -3 : 3;

  return (
    <motion.div
      initial="idle"
      whileHover="hover"
      whileTap={{ scale: 0.98, transition: { duration: DURATION.instant, ease: EASE_MICRO } }}
      variants={{
        idle: { y: 0, boxShadow: "0 1px 2px rgba(15,42,71,0.08)" },
        hover: {
          y: -1,
          boxShadow: "0 6px 16px -4px rgba(15,42,71,0.22)",
        },
      }}
      transition={{ duration: DURATION.micro, ease: EASE_MICRO }}
      className={cn("inline-block rounded-full", className)}
    >
      <Link
        href={href}
        className={cn(
          "inline-flex items-center gap-2 rounded-full bg-accent font-medium text-primary-dark",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
          size === "lg" ? "h-14 px-8 text-base" : "h-11 px-5 text-sm"
        )}
      >
        <span>{label}</span>
        <motion.span
          className="inline-flex"
          variants={{ idle: { x: 0 }, hover: { x: hoverX } }}
          transition={{ duration: DURATION.micro, ease: EASE_MICRO }}
        >
          <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
        </motion.span>
      </Link>
    </motion.div>
  );
}
