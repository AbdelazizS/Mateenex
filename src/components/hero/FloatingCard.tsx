"use client";

import { motion, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import type { ReactNode } from "react";
import { floatingCardVariants } from "./motion-variants";

interface FloatingCardProps {
  children: ReactNode;
  className?: string;
  /** 0 (background) – 1 (foreground): scales mouse-parallax displacement. */
  depth?: number;
  /** Entrance stagger delay, seconds. */
  delay?: number;
  /** Offsets the idle drift loop so cards don't move in lockstep. */
  driftDelay?: number;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}

export function FloatingCard({
  children,
  className,
  depth = 0.5,
  delay = 0,
  driftDelay = 0,
  mouseX,
  mouseY,
}: FloatingCardProps) {
  const reducedMotion = useReducedMotion();
  const parallaxX = useTransform(mouseX, (v) => v * depth * 16);
  const parallaxY = useTransform(mouseY, (v) => v * depth * 16);

  return (
    <motion.div
      className={className}
      variants={floatingCardVariants}
      custom={delay}
      style={reducedMotion ? undefined : { x: parallaxX, y: parallaxY }}
    >
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : { y: [0, -9, 0] }
        }
        transition={{
          duration: 5 + depth * 2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: driftDelay,
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
