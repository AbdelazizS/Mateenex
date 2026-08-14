"use client";

import { motion } from "framer-motion";
import { useScrollNavigation } from "@/hooks/useScrollNavigation";
import { NavLogo } from "./NavLogo";
import { NavLinks } from "./NavLinks";
import { CTAButton } from "./CTAButton";
import { MobileMenu } from "./MobileMenu";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { DURATION, EASE_ENTRANCE } from "@/lib/motion-tokens";
import { cn } from "@/lib/utils";
import { withLocale, type Locale } from "@/lib/i18n-config";
import type { Messages } from "@/messages";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: -12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_ENTRANCE } },
};

export function Navigation({ lang, t }: { lang: Locale; t: Messages }) {
  const { scrolled } = useScrollNavigation();

  return (
    <motion.header
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="container-px mx-auto max-w-[1440px] py-3">
        <motion.div
          animate={{
            backgroundColor: scrolled ? "rgba(255,255,255,0.72)" : "rgba(255,255,255,0)",
            boxShadow: scrolled
              ? "0 8px 30px rgba(15,42,71,0.08), 0 2px 8px rgba(15,42,71,0.06)"
              : "0 0px 0px rgba(15,42,71,0)",
            backdropFilter: scrolled ? "blur(20px)" : "blur(0px)",
          }}
          style={{ WebkitBackdropFilter: scrolled ? "blur(20px)" : "blur(0px)" }}
          transition={{ duration: DURATION.fast, ease: EASE_ENTRANCE }}
          className={cn(
            "flex items-center justify-between rounded-full px-5 transition-[padding] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            scrolled ? "py-2.5" : "py-3 sm:py-3.5 lg:py-4"
          )}
        >
          <motion.div variants={itemVariants}>
            <NavLogo scrolled={scrolled} lang={lang} />
          </motion.div>

          <motion.div variants={itemVariants}>
            <NavLinks scrolled={scrolled} lang={lang} t={t} />
          </motion.div>

          <motion.div variants={itemVariants} className="flex items-center gap-2">
            <div className="hidden sm:block">
              <LanguageSwitcher lang={lang} scrolled={scrolled} />
            </div>
            <CTAButton
              href={withLocale(lang, "/contact")}
              label={t.common.startProject}
              lang={lang}
              className="hidden sm:inline-block"
            />

            <MobileMenu scrolled={scrolled} lang={lang} t={t} />
          </motion.div>
        </motion.div>
      </div>
    </motion.header>
  );
}
