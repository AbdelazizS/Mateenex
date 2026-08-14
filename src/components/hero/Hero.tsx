"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { getGsap } from "@/lib/gsap";
import { HeroHeading } from "./HeroHeading";
import { HeroActions } from "./HeroActions";
import { HeroDashboard } from "./HeroDashboard";
import { heroContainerVariants, fadeUpVariants } from "./motion-variants";
import type { Locale } from "@/lib/i18n-config";
import type { Messages } from "@/messages";

export function Hero({ lang, t }: { lang: Locale; t: Messages }) {
  const sectionRef = useRef<HTMLElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!sectionRef.current || !dashboardRef.current) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      // Dashboard drifts slower than the page scroll — a soft parallax lag.
      gsap.to(dashboardRef.current, {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      // Hero content settles/fades as the next section approaches.
      gsap.to(sectionRef.current, {
        opacity: 0.4,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "60% top",
          end: "bottom top",
          scrub: 0.6,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[90svh] items-center overflow-hidden mesh-gradient-dark noise-overlay pb-16 pt-28"
    >
      <motion.div
        initial="hidden"
        animate="visible"
        variants={heroContainerVariants}
        className="container-px relative mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-16 lg:grid-cols-[44%_56%] lg:gap-6 xl:grid-cols-[38%_62%]"
      >
        <div className="flex flex-col items-start gap-7">
          <HeroHeading t={t} />
          <motion.p
            variants={fadeUpVariants}
            className="max-w-lg text-lg leading-relaxed text-white/60"
          >
            {t.home.hero.subhead}
          </motion.p>
          <div className="mt-2 w-full sm:w-auto">
            <HeroActions lang={lang} t={t} />
          </div>
        </div>

        <div ref={dashboardRef}>
          <HeroDashboard lang={lang} />
        </div>
      </motion.div>
    </section>
  );
}
