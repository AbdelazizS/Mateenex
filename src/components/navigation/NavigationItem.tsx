"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { DURATION, EASE_MICRO } from "@/lib/motion-tokens";

export interface NavigationItemProps {
  label: string;
  /** This is the current page. */
  active?: boolean;
  /** Renders a chevron (mega-menu triggers only). */
  chevron?: boolean;
  /** Mega-menu open state (triggers only). */
  open?: boolean;
  scrolled: boolean;
}

/**
 * Purely presentational nav item: label + hover underline + shared-layout
 * active indicator. Nested inside the real interactive element (a <button>
 * for mega-menu triggers, a <Link> for plain links) — see NavLinks.tsx.
 */
export function NavigationItem({ label, active, chevron, open, scrolled }: NavigationItemProps) {
  const isOn = Boolean(active || open);

  return (
    <motion.span
      initial="idle"
      animate={isOn ? "active" : "idle"}
      whileHover="hover"
      whileTap={{ scale: 0.98 }}
      className="relative inline-flex cursor-pointer select-none items-center gap-1 rounded-full px-4 py-2.5 text-[15px] font-medium"
    >
      <motion.span
        variants={{ idle: { opacity: 0.82 }, active: { opacity: 1 }, hover: { opacity: 1 } }}
        transition={{ duration: DURATION.instant, ease: EASE_MICRO }}
        className={cn("block", scrolled ? "text-primary" : "text-white")}
      >
        {label}
      </motion.span>

      {chevron && (
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: DURATION.micro, ease: EASE_MICRO }}
          className={cn("inline-flex", scrolled ? "text-primary/60" : "text-white/60")}
        >
          <ChevronDown className="h-3.5 w-3.5" />
        </motion.span>
      )}

      {!active && (
        <motion.span
          aria-hidden="true"
          variants={{ idle: { scaleX: 0, opacity: 0 }, hover: { scaleX: 1, opacity: 0.9 } }}
          transition={{ duration: 0.2, ease: EASE_MICRO }}
          className={cn(
            "pointer-events-none absolute inset-x-4 -bottom-0.5 h-[2px] origin-center rounded-full",
            scrolled ? "bg-primary" : "bg-white"
          )}
        />
      )}

      {active && (
        <motion.span
          layoutId="nav-active-indicator"
          aria-hidden="true"
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
          className="pointer-events-none absolute inset-x-4 -bottom-0.5 h-[2px] rounded-full bg-accent"
        />
      )}
    </motion.span>
  );
}
