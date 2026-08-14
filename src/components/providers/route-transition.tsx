"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { DURATION, EASE_ENTRANCE } from "@/lib/motion-tokens";
import { getLenisInstance } from "@/lib/lenis-instance";

/**
 * Resets scroll to top on every completed route change (App Router does
 * this by default, but Lenis's own rAF loop makes it worth reinforcing
 * explicitly) and gives the new page a very subtle fade-in — no exit
 * animation, so navigation never feels blocked or delayed.
 */
export function RouteTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    // A hash in the URL (e.g. /about#careers) means the browser is meant to
    // scroll to that element — forcing the top here would race and win.
    if (window.location.hash) return;

    // Lenis animates the native scroll position and tracks its own internal
    // target — a raw window.scrollTo() doesn't tell it that happened, so it
    // can fight back toward its stale target on the next frame. Resetting
    // through Lenis itself (when it's running) keeps both in sync.
    const lenis = getLenisInstance();
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: DURATION.fast, ease: EASE_ENTRANCE }}
    >
      {children}
    </motion.div>
  );
}
