import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { getFeaturedCaseStudies } from "@/data/case-studies";
import type { CaseStudy } from "@/types";
import { withLocale, type Locale } from "@/lib/i18n-config";
import type { Messages } from "@/messages";

function Meta({ project, t }: { project: CaseStudy; t: Messages }) {
  return (
    <div className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-5">
      <div className="flex gap-3 text-xs">
        <span className="w-20 shrink-0 font-medium uppercase tracking-wider text-white/35">
          {t.common.industry}
        </span>
        <span className="text-white/65">{project.industry}</span>
      </div>
      <div className="flex gap-3 text-xs">
        <span className="w-20 shrink-0 font-medium uppercase tracking-wider text-white/35">
          {t.common.capabilities}
        </span>
        <span className="text-white/65">{project.capabilities.slice(0, 4).join(" · ")}</span>
      </div>
    </div>
  );
}

export function Products({ lang, t }: { lang: Locale; t: Messages }) {
  const isAr = lang === "ar";
  const [lead, ...rest] = getFeaturedCaseStudies(lang);

  return (
    <section className="section-py relative overflow-hidden bg-primary-dark text-white noise-overlay">
      <div className="mesh-gradient-dark absolute inset-0" />
      <div className="container-px relative mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <Badge variant="dark">{t.home.products.badge}</Badge>
            <h2 className="mt-5 max-w-xl text-4xl font-bold leading-tight tracking-tight text-balance sm:text-5xl">
              {t.home.products.heading}
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/50">
              {t.home.products.body}
            </p>
          </Reveal>
        </div>

        <div className="mt-14 flex flex-col gap-6">
          {lead && (
            <Reveal>
              <Link
                href={withLocale(lang, `/case-studies/${lead.slug}`)}
                className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-secondary/30 lg:grid-cols-2"
              >
                <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto">
                  <Image
                    src={lead.image}
                    alt={lead.title}
                    fill
                    priority
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-col justify-center p-8 sm:p-10">
                  <span className="text-xs font-semibold uppercase tracking-wider text-secondary-light">
                    {isAr ? `مشروع ${lead.index} — ${lead.title}` : `Project ${lead.index} — ${lead.title}`}
                  </span>
                  <h3 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
                    {lead.tagline}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/55">{lead.description}</p>
                  <Meta project={lead} t={t} />
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                    {t.common.viewCaseStudy}
                    <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          )}

          <StaggerGroup className="grid grid-cols-1 gap-6 lg:grid-cols-2" stagger={0.12}>
            {rest.map((project) => (
              <StaggerItem key={project.slug}>
                <Link
                  href={withLocale(lang, `/case-studies/${project.slug}`)}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-secondary/30"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <span className="text-xs font-semibold uppercase tracking-wider text-secondary-light">
                      {isAr ? `مشروع ${project.index} — ${project.title}` : `Project ${project.index} — ${project.title}`}
                    </span>
                    <h3 className="mt-2 text-lg font-semibold text-white">{project.tagline}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-white/50">
                      {project.description}
                    </p>
                    <Meta project={project} t={t} />
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                      {t.common.viewCaseStudy}
                      <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        <Reveal delay={0.1} className="mt-12 flex justify-center">
          <Link
            href={withLocale(lang, "/case-studies")}
            className="group inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-white outline-none transition-colors duration-200 hover:text-secondary-light focus-visible:text-secondary-light focus-visible:ring-2 focus-visible:ring-secondary"
          >
            {t.common.viewAllCaseStudies}
            <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:-translate-y-0.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
