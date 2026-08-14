"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "@/components/brand/logo";
import { useReducedMotion } from "@/hooks/use-media-query";
import { EASE_ENTRANCE } from "@/lib/motion-tokens";
import type { Locale } from "@/lib/i18n-config";

// Never blocks on a fixed clock — it waits for the page to actually be
// ready (or a safety cap, whichever comes first) and only imposes a floor
// so the brand moment doesn't flash-blink on fast connections.
const MIN_HOLD = 650;
const SAFETY_CAP = 2500;

export function Preloader({ lang }: { lang: Locale }) {
  const isAr = lang === "ar";
  const [visible, setVisible] = useState(true);
  const [done, setDone] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      setDone(true);
      return;
    }

    document.body.style.overflow = "hidden";
    const start = Date.now();
    let settled = false;

    const finish = () => {
      if (settled) return;
      settled = true;
      const remaining = Math.max(0, MIN_HOLD - (Date.now() - start));
      window.setTimeout(() => setVisible(false), remaining);
    };

    // If everything critical is already loaded by the time this mounts,
    // `finish` fires (almost) immediately — the MIN_HOLD floor above is the
    // only thing keeping it on screen. Otherwise it waits for `load`, capped
    // by SAFETY_CAP so one slow, non-critical resource can never trap the
    // page behind the loader indefinitely.
    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
    }
    const safety = window.setTimeout(finish, SAFETY_CAP);

    return () => {
      window.removeEventListener("load", finish);
      window.clearTimeout(safety);
    };
  }, [reducedMotion]);

  if (done) return null;

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.body.style.overflow = "";
        setDone(true);
      }}
    >
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label={isAr ? "جارٍ التحميل" : "Loading"}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-primary-dark"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: EASE_ENTRANCE } }}
        >
          <motion.div
            className="flex flex-col items-center"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
            transition={{ duration: 0.5, ease: EASE_ENTRANCE }}
          >
            <Logo theme="light" markClassName="h-11 w-11" wordmarkClassName="text-2xl" />

            <motion.span
              className="mt-7 text-[10px] font-medium uppercase tracking-[0.22em] text-white/55"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.25 }}
            >
              {isAr ? "جارٍ التحضير" : "Initializing Experience"}
            </motion.span>

            {/* Indeterminate on purpose — there's no real download progress
                to report, and a fabricated percentage would be dishonest. */}
            <div className="mt-3 h-px w-24 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
              <motion.div
                className="h-full w-1/3 bg-secondary-light/70"
                animate={{ x: ["-100%", "300%"] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
