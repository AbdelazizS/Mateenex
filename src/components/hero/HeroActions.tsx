"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CTAButton } from "@/components/navigation/CTAButton";
import { DURATION, EASE_MICRO } from "@/lib/motion-tokens";
import { staggerListVariants, staggerItemVariants } from "./motion-variants";
import { withLocale, type Locale } from "@/lib/i18n-config";
import type { Messages } from "@/messages";

function SecondaryCTA({ lang, t }: { lang: Locale; t: Messages }) {
  const isAr = lang === "ar";
  return (
    <motion.div
      initial="idle"
      whileHover="hover"
      whileTap={{ scale: 0.98, transition: { duration: DURATION.instant, ease: EASE_MICRO } }}
      variants={{
        idle: { borderColor: "rgba(255,255,255,0.2)", backgroundColor: "rgba(255,255,255,0)" },
        hover: { borderColor: "rgba(255,255,255,0.4)", backgroundColor: "rgba(255,255,255,0.06)" },
      }}
      transition={{ duration: DURATION.micro, ease: EASE_MICRO }}
      className="block w-full rounded-full border backdrop-blur-sm sm:inline-block sm:w-auto"
    >
      <Link
        href={withLocale(lang, "/case-studies")}
        className="group/secondary flex h-14 w-full items-center justify-center gap-2 rounded-full px-8 text-base font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-primary-dark sm:w-auto"
      >
        {t.home.hero.viewCaseStudies}
        <motion.span
          className="inline-flex"
          variants={{ idle: { x: 0 }, hover: { x: isAr ? -4 : 4 } }}
          transition={{ duration: DURATION.micro, ease: EASE_MICRO }}
        >
          <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
        </motion.span>
      </Link>
    </motion.div>
  );
}

export function HeroActions({ lang, t }: { lang: Locale; t: Messages }) {
  return (
    <motion.div
      variants={staggerListVariants}
      className="flex flex-col gap-4 sm:flex-row sm:items-center"
    >
      <motion.div variants={staggerItemVariants}>
        <CTAButton
          href={withLocale(lang, "/contact")}
          label={t.common.startProject}
          lang={lang}
          size="lg"
          className="block w-full sm:inline-block sm:w-auto [&>a]:w-full [&>a]:justify-center sm:[&>a]:w-auto"
        />
      </motion.div>
      <motion.div variants={staggerItemVariants}>
        <SecondaryCTA lang={lang} t={t} />
      </motion.div>
    </motion.div>
  );
}
