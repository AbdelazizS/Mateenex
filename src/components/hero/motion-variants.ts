import type { Variants } from "framer-motion";
import { EASE_ENTRANCE } from "@/lib/motion-tokens";

export const heroContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_ENTRANCE },
  },
};

export const lineRevealVariants: Variants = {
  hidden: { y: "115%" },
  visible: {
    y: "0%",
    transition: { duration: 0.85, ease: EASE_ENTRANCE },
  },
};

export const staggerListVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_ENTRANCE },
  },
};

export const dashboardVariants: Variants = {
  hidden: { opacity: 0, scale: 0.97, y: 24 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 1, ease: EASE_ENTRANCE, delay: 0.3 },
  },
};

export const floatingCardVariants: Variants = {
  hidden: { opacity: 0, scale: 0.92, y: 16 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_ENTRANCE, delay },
  }),
};
