"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { getTestimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n-config";
import type { Messages } from "@/messages";

export function Testimonials({ lang, t }: { lang: Locale; t: Messages }) {
  const testimonials = getTestimonials(lang);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = (dir: number) => {
    setDirection(dir);
    setIndex((prev) => (prev + dir + testimonials.length) % testimonials.length);
  };

  const current = testimonials[index];

  return (
    <section className="section-py bg-light">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
          <Reveal>
            <Badge variant="light">{t.home.testimonials.badge}</Badge>
            <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-primary text-balance sm:text-5xl">
              {t.home.testimonials.heading}
            </h2>
            <div className="mt-8 flex items-center gap-3">
              <button
                onClick={() => go(-1)}
                aria-label={t.home.testimonials.previous}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/10 text-primary transition-all hover:border-secondary/40 hover:bg-secondary/5"
              >
                <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
              </button>
              <button
                onClick={() => go(1)}
                aria-label={t.home.testimonials.next}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/10 text-primary transition-all hover:border-secondary/40 hover:bg-secondary/5"
              >
                <ChevronRight className="h-4 w-4 rtl:rotate-180" />
              </button>
              <div className="ms-2 flex gap-1.5">
                {testimonials.map((_, i) => (
                  <span
                    key={i}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-300",
                      i === index ? "w-6 bg-secondary" : "w-1.5 bg-primary/15"
                    )}
                  />
                ))}
              </div>
            </div>
          </Reveal>

          <div className="relative overflow-hidden rounded-3xl border border-primary/8 bg-white p-10 shadow-card">
            <Quote className="h-10 w-10 text-secondary/15" />
            <div className="relative mt-4 min-h-[180px]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={index}
                  custom={direction}
                  initial={{ opacity: 0, x: 40 * direction }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 * direction }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex gap-1">
                    {Array.from({ length: current.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="mt-4 text-lg leading-relaxed text-primary/80 text-balance">
                    “{current.quote}”
                  </p>
                  <div className="mt-6">
                    <p className="text-sm font-semibold text-primary">{current.name}</p>
                    <p className="text-xs text-dark/45">{current.role}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
