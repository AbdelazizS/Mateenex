import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getServiceCategories } from "@/data/services";
import { withLocale, type Locale } from "@/lib/i18n-config";
import type { Messages } from "@/messages";

export function Services({ lang, t }: { lang: Locale; t: Messages }) {
  const serviceCategories = getServiceCategories(lang);

  return (
    <section id="services" className="section-py bg-light">
      <div className="container-px mx-auto max-w-7xl">
        <Reveal>
          <Badge variant="light">{t.home.services.badge}</Badge>
          <h2 className="mt-5 max-w-2xl text-4xl font-bold leading-tight tracking-tight text-primary text-balance sm:text-5xl">
            {t.home.services.heading}
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-dark/55">
            {t.home.services.body}
          </p>
          <Link
            href={withLocale(lang, "/services")}
            className="group mt-6 inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-primary outline-none transition-colors duration-200 hover:text-secondary focus-visible:text-secondary focus-visible:ring-2 focus-visible:ring-secondary"
          >
            {t.home.services.exploreAll}
            <ArrowRight className="h-4 w-4 rtl:rotate-180 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
          </Link>
        </Reveal>

        <div className="mt-16 flex flex-col gap-14">
          {serviceCategories.map((category) => (
            <div key={category.title}>
              <Reveal className="flex items-baseline gap-3 border-b border-primary/10 pb-3">
                <span className="text-xs font-semibold tabular-nums text-secondary">
                  {category.index}
                </span>
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-dark/45">
                  {category.title}
                </h3>
              </Reveal>

              <StaggerGroup
                className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2"
                stagger={0.08}
              >
                {category.items.map((service) => {
                  const Icon = service.icon;
                  return (
                    <StaggerItem key={service.title}>
                      <Link
                        href={withLocale(lang, service.href)}
                        aria-label={`${service.title} — ${t.common.learnMore}`}
                        className="group flex h-full flex-col rounded-2xl border border-primary/8 bg-white p-6 outline-none transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-secondary/25 hover:shadow-card focus-visible:-translate-y-1 focus-visible:border-secondary/25 focus-visible:shadow-card focus-visible:ring-2 focus-visible:ring-secondary"
                      >
                        <div className="flex items-center justify-between">
                          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/10 text-primary/60 transition-colors duration-300 group-hover:border-secondary/30 group-hover:text-secondary">
                            <Icon className="h-5 w-5" />
                          </span>
                          <span className="text-xs font-semibold tabular-nums text-dark/25 transition-colors duration-300 group-hover:text-secondary">
                            {service.index}
                          </span>
                        </div>

                        <h4 className="mt-5 text-base font-semibold text-primary transition-colors duration-300 group-hover:text-secondary">
                          {service.title}
                        </h4>
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-dark/55">
                          {service.description}
                        </p>

                        <ul className="mt-4 flex flex-wrap gap-1.5">
                          {service.capabilities.map((cap) => (
                            <li
                              key={cap}
                              className="rounded-full border border-primary/10 px-2.5 py-1 text-[11px] text-dark/45"
                            >
                              {cap}
                            </li>
                          ))}
                        </ul>

                        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-dark/40 transition-colors duration-300 group-hover:text-secondary">
                          {t.common.learnMore}
                          <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                        </span>
                      </Link>
                    </StaggerItem>
                  );
                })}
              </StaggerGroup>
            </div>
          ))}
        </div>

        <Reveal
          delay={0.1}
          className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-primary/10 pt-10 sm:flex-row sm:items-center"
        >
          <div>
            <h3 className="text-lg font-semibold text-primary">
              {t.home.services.ctaHeading}
            </h3>
            <p className="mt-1 text-sm text-dark/55">
              {t.home.services.ctaBody}
            </p>
          </div>
          <Button asChild variant="dark">
            <Link href={withLocale(lang, "/contact")}>
              {t.home.services.startProject} <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
            </Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
