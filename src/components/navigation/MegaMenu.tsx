"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, CalendarClock } from "lucide-react";
import type { MegaMenuConfig } from "@/types/navigation";
import { EASE_ENTRANCE, DURATION } from "@/lib/motion-tokens";
import { cn } from "@/lib/utils";

// Rendered inside Radix's NavigationMenuContent, which already owns the
// show/hide transition (see ui/navigation-menu.tsx) and the outer card chrome
// lives on NavigationMenuViewport — this only needs its own entrance stagger,
// no exit variant (Radix's Presence removes it from the DOM once the
// Content/Viewport's own CSS transition has finished, well after it has
// already faded out).
const panelVariants = {
  hidden: {},
  visible: {
    transition: { when: "beforeChildren", staggerChildren: 0.045, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: -6 },
  visible: { opacity: 1, y: 0, transition: { duration: DURATION.fast, ease: EASE_ENTRANCE } },
};

interface MegaMenuProps {
  menu: MegaMenuConfig;
  onNavigate: () => void;
}

export function MegaMenu({ menu, onNavigate }: MegaMenuProps) {
  return (
    <motion.div variants={panelVariants} initial="hidden" animate="visible">
      <div className={cn("grid gap-1 p-4", menu.featured && "grid-cols-[1.6fr_1fr] gap-4")}>
        <div className={cn("grid gap-0.5", menu.columns === 2 ? "grid-cols-2" : "grid-cols-1")}>
          {menu.items.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div key={item.title} variants={itemVariants}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className="group/item flex items-start gap-3.5 rounded-2xl p-3.5 outline-none transition-colors duration-150 hover:bg-secondary/6 focus-visible:bg-secondary/6 focus-visible:ring-2 focus-visible:ring-secondary"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/6 text-primary transition-colors duration-150 group-hover/item:bg-secondary group-hover/item:text-white">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-primary">{item.title}</span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-dark/50">
                      {item.description}
                    </span>
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {menu.featured && (
          <motion.div
            variants={itemVariants}
            className="relative flex flex-col overflow-hidden rounded-2xl bg-primary-dark p-6 text-white"
          >
            <div className="mesh-gradient-dark absolute inset-0 opacity-70" />
            <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-accent">
              <CalendarClock className="h-5 w-5" />
            </div>
            <span className="relative mt-4 text-[11px] font-semibold uppercase tracking-wider text-secondary-light">
              {menu.featured.eyebrow}
            </span>
            <h3 className="relative mt-1.5 text-base font-semibold">{menu.featured.title}</h3>
            <p className="relative mt-1.5 text-xs leading-relaxed text-white/55">
              {menu.featured.description}
            </p>
            <Link
              href={menu.featured.href}
              onClick={onNavigate}
              className="group/fcta relative mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent outline-none focus-visible:underline"
            >
              {menu.featured.ctaLabel}
              <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100 transition-transform duration-150 group-hover/fcta:translate-x-0.5 group-hover/fcta:-translate-y-0.5" />
            </Link>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
