import { motion } from "framer-motion";
import { lineRevealVariants } from "./motion-variants";
import type { Messages } from "@/messages";

export function HeroHeading({ t }: { t: Messages }) {
  const lines = [
    { text: t.home.hero.lineOne, accent: false },
    { text: t.home.hero.lineTwo, accent: true },
  ];
  return (
    <h1 className="text-5xl font-bold leading-[1.08] tracking-tight text-white text-balance sm:text-6xl lg:text-[64px]">
      {lines.map((line) => (
        <span key={line.text} className="block overflow-hidden pb-1">
          <motion.span
            variants={lineRevealVariants}
            className={line.accent ? "block text-gradient-gold" : "block"}
          >
            {line.text}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}
