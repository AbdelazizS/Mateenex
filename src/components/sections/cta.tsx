import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { withLocale, type Locale } from "@/lib/i18n-config";
import type { Messages } from "@/messages";

export function Cta({ lang, t }: { lang: Locale; t: Messages }) {
  return (
    <section className="container-px mx-auto max-w-7xl py-16 sm:py-20">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-primary-dark px-8 py-16 text-white noise-overlay sm:px-16 sm:py-20">
          <div className="mesh-gradient-dark absolute inset-0" />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-balance sm:text-4xl lg:text-5xl">
                {t.home.cta.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/55">
                {t.home.cta.body}
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" variant="gold">
                <Link href={withLocale(lang, "/contact")}>
                  {t.common.bookDiscoveryCall}{" "}
                  <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href={withLocale(lang, "/contact")}>{t.common.contactUs}</Link>
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
