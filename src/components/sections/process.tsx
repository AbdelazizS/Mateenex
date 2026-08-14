"use client";

import { useEffect, useRef } from "react";
import { getGsap } from "@/lib/gsap";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { getProcessSteps } from "@/data/process";
import type { Locale } from "@/lib/i18n-config";
import type { Messages } from "@/messages";

export function Process({ lang, t }: { lang: Locale; t: Messages }) {
  const processSteps = getProcessSteps(lang);
  const rowRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const vLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      if (lineRef.current && rowRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: rowRef.current,
              start: "top 75%",
              end: "bottom 55%",
              scrub: 0.6,
            },
          }
        );
      }
      if (vLineRef.current) {
        gsap.fromTo(
          vLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: vLineRef.current,
              start: "top 80%",
              end: "bottom 70%",
              scrub: 0.6,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="section-py relative overflow-hidden bg-primary-dark text-white noise-overlay">
      <div className="mesh-gradient-dark absolute inset-0" />
      <div className="container-px relative mx-auto max-w-7xl">
        <Reveal className="text-center">
          <Badge variant="dark" className="mx-auto">
            {t.home.process.badge}
          </Badge>
          <h2 className="mx-auto mt-5 max-w-xl text-4xl font-bold leading-tight tracking-tight text-balance sm:text-5xl">
            {t.home.process.heading}
          </h2>
        </Reveal>

        <div ref={rowRef} className="relative mt-20 hidden lg:block">
          <div className="absolute inset-x-0 top-6 h-px bg-white/10" />
          <div
            ref={lineRef}
            className="absolute inset-x-0 top-6 h-px origin-left rtl:origin-right bg-gradient-to-r from-secondary via-secondary to-accent"
          />
          <div className="relative grid grid-cols-7 gap-2">
            {processSteps.map((step, i) => (
              <Reveal key={step.index} delay={i * 0.06} y={16} className="flex flex-col items-center text-center">
                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-secondary/40 bg-primary-dark text-sm font-bold text-secondary-light shadow-glow-teal">
                  {step.index}
                </div>
                <h3 className="mt-4 text-sm font-semibold text-white">{step.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/45">{step.description}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="relative mt-16 space-y-8 lg:hidden">
          <div className="absolute start-6 top-2 bottom-2 w-px bg-white/10" />
          <div ref={vLineRef} className="absolute start-6 top-2 bottom-2 w-px origin-top bg-secondary" />
          {processSteps.map((step, i) => (
            <Reveal key={step.index} delay={i * 0.05} className="relative flex items-start gap-5">
              <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-secondary/40 bg-primary-dark text-sm font-bold text-secondary-light">
                {step.index}
              </div>
              <div className="pt-2.5">
                <h3 className="text-sm font-semibold text-white">{step.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-white/45">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
