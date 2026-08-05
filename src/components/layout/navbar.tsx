"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, MapPin, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet";
import { Magnetic } from "@/components/motion/magnetic-button";
import { navItems } from "@/data/nav";
import { cn } from "@/lib/utils";

function NavUnderline() {
  return (
    <span className="pointer-events-none absolute inset-x-3 -bottom-1 h-px origin-left scale-x-0 bg-current transition-transform duration-300 ease-out group-hover:scale-x-100" />
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const textTone = scrolled ? "text-primary" : "text-white";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-3" : "py-5"
      )}
    >
      <div className="container-px mx-auto max-w-7xl">
        <div
          className={cn(
            "flex items-center justify-between rounded-full px-5 py-2.5 transition-all duration-500",
            scrolled
              ? "glass-light shadow-card"
              : "border border-white/0 bg-transparent"
          )}
        >
          <Link href="/" className="flex items-center gap-2">
            <Logo theme={scrolled ? "dark" : "light"} />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.items && setOpenDropdown(item.label)}
                onMouseLeave={() => item.items && setOpenDropdown(null)}
              >
                {item.href ? (
                  <Link
                    href={item.href}
                    className={cn(
                      "group relative flex items-center gap-1 rounded-full px-4 py-2.5 text-sm font-medium transition-colors",
                      textTone
                    )}
                  >
                    {item.label}
                    <NavUnderline />
                  </Link>
                ) : (
                  <button
                    className={cn(
                      "group relative flex items-center gap-1 rounded-full px-4 py-2.5 text-sm font-medium transition-colors",
                      textTone
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-300",
                        openDropdown === item.label && "rotate-180"
                      )}
                    />
                    <NavUnderline />
                  </button>
                )}

                <AnimatePresence>
                  {item.items && openDropdown === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute left-1/2 top-full mt-3 w-80 -translate-x-1/2 rounded-2xl border border-primary/8 bg-white p-3 shadow-lift"
                    >
                      {item.items.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          className="group/item flex items-center justify-between rounded-xl px-4 py-3 transition-colors hover:bg-secondary/8"
                        >
                          <span>
                            <span className="block text-sm font-semibold text-primary">
                              {sub.label}
                            </span>
                            {sub.description && (
                              <span className="mt-0.5 block text-xs text-dark/50">
                                {sub.description}
                              </span>
                            )}
                          </span>
                          <ArrowUpRight className="h-4 w-4 shrink-0 -translate-x-1 text-secondary opacity-0 transition-all duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-100" />
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div
              className={cn(
                "hidden items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium md:flex",
                scrolled
                  ? "border-primary/10 text-primary/60"
                  : "border-white/15 text-white/70"
              )}
            >
              <MapPin className="h-3 w-3" />
              Dubai, UAE
            </div>

            <Magnetic className="hidden sm:block">
              <Button asChild size="sm" variant="gold">
                <Link href="/contact">
                  Start a Project <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </Magnetic>

            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <button
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-full transition-colors lg:hidden",
                    scrolled ? "text-primary hover:bg-primary/5" : "text-white hover:bg-white/10"
                  )}
                  aria-label="Open menu"
                >
                  <Menu className="h-5 w-5" />
                </button>
              </SheetTrigger>
              <SheetContent open={mobileOpen}>
                <div className="flex h-full flex-col px-7 pt-8">
                  <Logo theme="light" className="mb-10" />
                  <nav className="flex flex-1 flex-col gap-1 overflow-y-auto">
                    {navItems.map((item) => (
                      <div key={item.label} className="border-b border-white/8 py-1">
                        {item.href ? (
                          <Link
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className="block py-3.5 text-lg font-medium text-white"
                          >
                            {item.label}
                          </Link>
                        ) : (
                          <div className="py-3.5">
                            <span className="text-sm font-semibold uppercase tracking-wider text-secondary-light">
                              {item.label}
                            </span>
                            <div className="mt-2 flex flex-col gap-1">
                              {item.items?.map((sub) => (
                                <Link
                                  key={sub.label}
                                  href={sub.href}
                                  onClick={() => setMobileOpen(false)}
                                  className="py-2 text-base text-white/80"
                                >
                                  {sub.label}
                                </Link>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </nav>
                  <div className="mb-10 mt-6">
                    <Button asChild variant="gold" className="w-full" size="lg">
                      <Link href="/contact" onClick={() => setMobileOpen(false)}>
                        Start a Project <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
