"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-media-query";

const TOTAL_DURATION = 1500;

function ProgressCounter({ value }: { value: ReturnType<typeof useMotionValue<number>> }) {
  const rounded = useTransform(value, (v) => Math.round(v));
  return <motion.span>{rounded}</motion.span>;
}

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [done, setDone] = useState(false);
  const reducedMotion = useReducedMotion();
  const progress = useMotionValue(0);
  const smoothProgress = useSpring(progress, { stiffness: 60, damping: 20, mass: 1 });
  const progressScaleX = useTransform(smoothProgress, (v) => v / 100);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      setDone(true);
      return;
    }

    document.body.style.overflow = "hidden";
    progress.set(100);

    const hideTimer = setTimeout(() => setVisible(false), TOTAL_DURATION);
    return () => {
      clearTimeout(hideTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-primary-dark"
          initial={{ opacity: 1 }}
          exit={{ y: "-100%", transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } }}
        >
          <div className="mesh-gradient-dark absolute inset-0 opacity-70" />

          <div className="relative flex flex-col items-center">
            <svg viewBox="0 0 44 44" fill="none" className="h-16 w-16">
              <motion.rect
                x="0.5"
                y="0.5"
                width="43"
                height="43"
                rx="11"
                stroke="rgba(255,255,255,0.15)"
                strokeWidth="1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
              <motion.path
                d="M11 30V14L22 24.5L33 14V30"
                stroke="white"
                strokeWidth="3.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.15, ease: [0.65, 0, 0.35, 1] }}
              />
              <motion.circle
                cx="22"
                cy="24.5"
                r="2.4"
                fill="#D9A441"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.75 }}
              />
            </svg>

            <motion.div
              className="mt-5 h-[2px] w-16 origin-left bg-accent"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.45, delay: 0.85, ease: [0.65, 0, 0.35, 1] }}
            />

            <motion.span
              className="mt-4 text-xl font-bold tracking-tight text-white"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.0 }}
            >
              Mateenex
            </motion.span>

            <motion.div
              className="mt-8 flex items-center gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 1.05 }}
            >
              <div className="h-px w-28 overflow-hidden bg-white/10">
                <motion.div
                  className="h-full bg-secondary"
                  style={{ scaleX: progressScaleX, transformOrigin: "left" }}
                />
              </div>
              <span className="w-8 text-xs tabular-nums text-white/50">
                <ProgressCounter value={smoothProgress} />%
              </span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
