"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Magnetic } from "@/components/motion/magnetic-button";
import { CursorGlow } from "@/components/motion/cursor-glow";
import { CountUpOnView } from "@/components/motion/count-up";
import { FloatingDashboard } from "@/components/dashboard/floating-dashboard";

const headlineLines = [
  ["Solid", "software,"],
  ["built", "to", "last."],
];

const heroStats = [
  { value: 6, suffix: "+", label: "Years Experience" },
  { value: 50, suffix: "+", label: "Projects Delivered" },
  { value: 99, suffix: "%", label: "Client Satisfaction" },
];

export function Hero() {
  return (
    <section className="relative isolate flex min-h-screen items-center overflow-hidden mesh-gradient-dark noise-overlay pt-28 pb-16">
      <CursorGlow />

      <div className="container-px relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-8">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="dark">
              <MapPin className="h-3 w-3" /> Dubai, UAE
            </Badge>
          </motion.div>

          <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight text-white text-balance sm:text-6xl lg:text-7xl">
            {headlineLines.map((line, lineIdx) => (
              <span key={lineIdx} className="block overflow-hidden pb-1">
                {line.map((word, wordIdx) => (
                  <motion.span
                    key={word}
                    className={`inline-block ${lineIdx === 1 ? "text-gradient-gold" : ""} mr-[0.28em]`}
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      duration: 0.8,
                      delay: 0.15 + (lineIdx * line.length + wordIdx) * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-6 max-w-lg text-lg leading-relaxed text-white/60"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
          >
            We design and engineer scalable digital platforms for real estate,
            marketplaces, enterprises, and startups across the Middle East and beyond.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85 }}
          >
            <Magnetic>
              <Button asChild size="lg" variant="gold">
                <Link href="/contact">
                  Start Your Project <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button asChild size="lg" variant="outline">
                <Link href="/case-studies">View Case Studies</Link>
              </Button>
            </Magnetic>
          </motion.div>

          <motion.div
            className="mt-14 flex flex-wrap gap-x-10 gap-y-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.05 }}
          >
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-bold text-white">
                  <CountUpOnView end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-1 text-xs text-white/45">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <FloatingDashboard />
        </motion.div>
      </div>

      <motion.div
        className="absolute inset-x-0 bottom-8 hidden flex-col items-center gap-2 text-white/40 sm:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { duration: 0.6, delay: 1.4 }, y: { duration: 2, repeat: Infinity, ease: "easeInOut" } }}
      >
        <span className="text-[11px] uppercase tracking-widest">Scroll</span>
        <ChevronDown className="h-4 w-4" />
      </motion.div>
    </section>
  );
}
