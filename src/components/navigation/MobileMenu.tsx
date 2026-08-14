"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Menu, MapPin } from "lucide-react";
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Logo } from "@/components/brand/logo";
import { CTAButton } from "./CTAButton";
import { getSimpleLinks, getMegaMenus } from "@/data/navigation";
import { DURATION, EASE_ENTRANCE } from "@/lib/motion-tokens";
import { cn } from "@/lib/utils";
import { withLocale, type Locale } from "@/lib/i18n-config";
import type { Messages } from "@/messages";

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.045, delayChildren: 0.1 } },
};

const rowVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: DURATION.base, ease: EASE_ENTRANCE } },
};

interface MobileMenuProps {
  scrolled: boolean;
  lang: Locale;
  t: Messages;
}

export function MobileMenu({ scrolled, lang, t }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);
  const simpleLinks = getSimpleLinks(lang, t);
  const megaMenus = getMegaMenus(lang, t);
  const isAr = lang === "ar";

  // Safety net: any completed route change closes the sheet, even if it
  // happened some way other than tapping one of these links (back/forward).
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label={t.nav.openMenu}
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-full outline-none transition-colors duration-200 lg:hidden",
            "focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2",
            scrolled ? "text-primary hover:bg-primary/5" : "text-white hover:bg-white/10"
          )}
        >
          <Menu className="h-5 w-5" />
        </button>
      </SheetTrigger>

      <SheetContent open={open} rtl={isAr} className="bg-primary-dark">
        <div className="flex h-full flex-col px-6 pt-7">
          <Logo theme="light" />

          <motion.nav
            variants={listVariants}
            initial="hidden"
            animate={open ? "visible" : "hidden"}
            className="mt-8 flex-1 overflow-y-auto pb-6"
            aria-label="Mobile"
          >
            {megaMenus.map((menu) => (
              <motion.div key={menu.key} variants={rowVariants} className="border-b border-white/8">
                <Accordion type="single" collapsible>
                  <AccordionItem value={menu.key} className="border-none">
                    <AccordionTrigger className="py-4 text-lg font-medium text-white hover:no-underline">
                      {menu.label}
                    </AccordionTrigger>
                    <AccordionContent className="pb-2 pe-0">
                      <ul className="flex flex-col gap-1">
                        {menu.items.map((item) => (
                          <li key={item.title}>
                            <Link
                              href={item.href}
                              onClick={close}
                              className="flex items-center gap-3 rounded-xl px-2 py-3 text-[15px] text-white/70 outline-none transition-colors duration-150 hover:bg-white/5 hover:text-white focus-visible:bg-white/5 focus-visible:text-white"
                            >
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/8 text-secondary-light">
                                <item.icon className="h-4 w-4" />
                              </span>
                              {item.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </motion.div>
            ))}

            {simpleLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <motion.div key={link.href} variants={rowVariants} className="border-b border-white/8">
                  <Link
                    href={link.href}
                    onClick={close}
                    className={cn(
                      "flex items-center justify-between py-4 text-lg font-medium outline-none transition-colors duration-150",
                      active ? "text-accent" : "text-white"
                    )}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              );
            })}

            <motion.div variants={rowVariants} className="mt-6 flex items-center gap-1.5 text-sm text-white/40">
              <MapPin className="h-3.5 w-3.5" />
              {t.common.dubaiUae}
            </motion.div>
          </motion.nav>

          <motion.div
            variants={rowVariants}
            initial="hidden"
            animate={open ? "visible" : "hidden"}
            className="mb-8 mt-4 shrink-0"
          >
            <CTAButton
              href={withLocale(lang, "/contact")}
              label={t.common.startProject}
              lang={lang}
              size="lg"
              className="block w-full [&>a]:w-full [&>a]:justify-center"
            />
          </motion.div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
