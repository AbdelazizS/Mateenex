"use client";

import { useRef } from "react";
import type { MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { Building2, Users2, ShoppingCart, Bot, Cloud } from "lucide-react";
import { DashboardFrame } from "@/components/dashboard/DashboardFrame";
import { FloatingCard } from "./FloatingCard";
import { CapabilityChip } from "./CapabilityChip";
import { dashboardVariants } from "./motion-variants";
import type { Locale } from "@/lib/i18n-config";

// Corner/edge chips are absolutely positioned against the padding box of the
// wrapper below (not the anchor). As long as the wrapper's vertical padding
// exceeds a chip's height, a chip's row can never intersect the anchor's row
// regardless of the anchor's actual (content-driven) height — no guessing.
function getCapabilities(lang: Locale) {
  const isAr = lang === "ar";
  return [
    { icon: Building2, label: isAr ? "العقارات" : "Real Estate", position: "absolute start-0 top-0" },
    { icon: Bot, label: isAr ? "أتمتة الذكاء الاصطناعي" : "AI Automation", position: "absolute left-1/2 top-0 -translate-x-1/2" },
    { icon: Users2, label: "CRM", position: "absolute end-0 top-0" },
    { icon: ShoppingCart, label: isAr ? "الأسواق الرقمية" : "Marketplace", position: "absolute start-0 bottom-0" },
    { icon: Cloud, label: isAr ? "البنية السحابية" : "Cloud Infrastructure", position: "absolute end-0 bottom-0" },
  ];
}

export function HeroDashboard({ lang }: { lang: Locale }) {
  const capabilities = getCapabilities(lang);
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mouseX = useSpring(rawX, { stiffness: 120, damping: 20, mass: 0.5 });
  const mouseY = useSpring(rawY, { stiffness: 120, damping: 20, mass: 0.5 });
  const rotateX = useTransform(mouseY, (v) => v * -6);
  const rotateY = useTransform(mouseX, (v) => v * 6);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div
      className="relative mx-auto w-full max-w-[640px] lg:max-w-[780px] xl:max-w-[900px]"
      style={{ perspective: 1800 }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(15,163,163,0.28),transparent_70%)] blur-2xl"
      />

      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        variants={dashboardVariants}
        style={{
          transformStyle: "preserve-3d",
          rotateX: reducedMotion ? 0 : rotateX,
          rotateY: reducedMotion ? 0 : rotateY,
        }}
        className="relative lg:py-24"
      >
        {/* single anchor — in normal flow, so the wrapper's height always
            matches its real content height instead of a guessed value */}
        <FloatingCard
          mouseX={mouseX}
          mouseY={mouseY}
          depth={0.25}
          delay={0.5}
          className="mx-auto w-[92%] sm:w-[460px] lg:w-[520px] xl:w-[580px]"
        >
          <DashboardFrame lang={lang} />
        </FloatingCard>

        {/* domain breadth, communicated as light accents — not competing UI */}
        {capabilities.map(({ icon, label, position }, i) => (
          <FloatingCard
            key={label}
            mouseX={mouseX}
            mouseY={mouseY}
            depth={0.5 + i * 0.07}
            delay={0.7 + i * 0.08}
            driftDelay={i * 0.4}
            className={`${position} hidden lg:block`}
          >
            <CapabilityChip icon={icon} label={label} />
          </FloatingCard>
        ))}
      </motion.div>
    </div>
  );
}
