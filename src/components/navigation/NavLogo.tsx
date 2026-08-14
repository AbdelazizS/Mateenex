"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { DURATION, EASE_MICRO } from "@/lib/motion-tokens";
import { cn } from "@/lib/utils";
import { withLocale, type Locale } from "@/lib/i18n-config";

interface NavLogoProps {
  scrolled: boolean;
  lang: Locale;
}

export function NavLogo({ scrolled, lang }: NavLogoProps) {
  return (
    <Link
      href={withLocale(lang, "/")}
      aria-label="Mateenex — home"
      className="group/logo relative flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
    >
      <motion.span
        className="inline-flex"
        initial="idle"
        whileHover="hover"
        whileTap={{ scale: 0.98 }}
      >
        <motion.span
          variants={{ idle: { rotate: 0, scale: 1 }, hover: { rotate: 2, scale: 1.01 } }}
          transition={{ duration: DURATION.micro, ease: EASE_MICRO }}
          className="inline-flex"
        >
          <Image
            src="/brand/logo-mark.png"
            alt=""
            width={96}
            height={96}
            priority
            aria-hidden="true"
            className="h-8 w-8 object-contain sm:h-9 sm:w-9"
          />
        </motion.span>
        <motion.span
          variants={{ idle: { opacity: 1 }, hover: { opacity: 1 } }}
          className={cn(
            "ms-2.5 self-center text-[17px] font-semibold tracking-tight transition-colors duration-200",
            scrolled ? "text-primary" : "text-white"
          )}
        >
          <motion.span
            variants={{ idle: { opacity: 0.92 }, hover: { opacity: 1 } }}
            transition={{ duration: DURATION.micro, ease: EASE_MICRO }}
            className="inline-block"
          >
            Mateenex
          </motion.span>
        </motion.span>
      </motion.span>
    </Link>
  );
}
