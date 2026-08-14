import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { caseStudySlugs, getCaseStudy, getAdjacentCaseStudies } from "@/data/case-studies";
import { locales, isLocale, withLocale, buildAlternates, siteUrl } from "@/lib/i18n-config";

export function generateStaticParams() {
  return locales.flatMap((lang) => caseStudySlugs.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/case-studies/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const project = getCaseStudy(lang, slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.description,
    alternates: buildAlternates(lang, `/case-studies/${slug}`),
    openGraph: {
      title: `${project.title} | Mateenex`,
      description: project.description,
      images: [{ url: project.image }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Mateenex`,
      description: project.description,
      images: [project.image],
    },
  };
}

export default async function CaseStudyDetailPage({
  params,
}: PageProps<"/[lang]/case-studies/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const isAr = lang === "ar";
  const project = getCaseStudy(lang, slug);
  if (!project) notFound();

  const { previous, next } = getAdjacentCaseStudies(lang, slug);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: isAr ? "الرئيسية" : "Home",
        item: `${siteUrl}${withLocale(lang, "/")}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: isAr ? "أعمالنا" : "Case Studies",
        item: `${siteUrl}${withLocale(lang, "/case-studies")}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: `${siteUrl}${withLocale(lang, `/case-studies/${slug}`)}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <section className="relative overflow-hidden bg-primary-dark pb-24 pt-40 text-white noise-overlay sm:pb-32 sm:pt-48">
        <div className="mesh-gradient-dark absolute inset-0" />
        <div className="container-px relative mx-auto max-w-7xl">
          <Reveal>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-white/45">
              <Link href={withLocale(lang, "/case-studies")} className="transition-colors duration-200 hover:text-white">
                {isAr ? "أعمالنا" : "Case Studies"}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-white/70">{project.title}</span>
            </nav>

            <Badge variant="dark" className="mt-6">
              {project.industry}
            </Badge>
            <h1 className="mt-5 max-w-2xl text-4xl font-bold leading-tight tracking-tight text-balance sm:text-6xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-xl text-lg text-white/60">{project.tagline}</p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/50">{project.overview}</p>

            <Link
              href={withLocale(lang, "/case-studies")}
              className="group mt-8 inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-white/70 outline-none transition-colors duration-200 hover:text-white focus-visible:text-white focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <ArrowLeft className="h-4 w-4 rtl:rotate-180 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-1 rtl:group-hover:translate-x-1" />
              {isAr ? "العودة إلى أعمالنا" : "Back to Case Studies"}
            </Link>
          </Reveal>
        </div>
      </section>

      <div className="bg-light">
        <div className="container-px mx-auto max-w-6xl">
          <Reveal className="relative -mt-14 aspect-[16/9] overflow-hidden rounded-3xl border border-primary/8 shadow-lift sm:-mt-20">
            <Image
              src={project.image}
              alt={`${project.title} interface`}
              fill
              priority
              sizes="(min-width: 1024px) 1120px, 100vw"
              className="object-cover object-top"
            />
          </Reveal>
        </div>
      </div>

      <section className="section-py bg-light">
        <div className="container-px mx-auto max-w-4xl">
          <Reveal className="grid grid-cols-2 gap-6 border-b border-primary/10 pb-10 sm:grid-cols-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-dark/40">{isAr ? "الصناعة" : "Industry"}</p>
              <p className="mt-1.5 text-sm font-medium text-primary">{project.industry}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-dark/40">{isAr ? "نوع المشروع" : "Project Type"}</p>
              <p className="mt-1.5 text-sm font-medium text-primary">{project.projectType}</p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-dark/40">{isAr ? "الخدمات" : "Services"}</p>
              <p className="mt-1.5 text-sm font-medium text-primary">{project.services.join(isAr ? "، " : ", ")}</p>
            </div>
          </Reveal>

          {project.challenge && (
            <Reveal className="mt-12">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
                {isAr ? "التحدي" : "The Challenge"}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-dark/70">{project.challenge}</p>
            </Reveal>
          )}

          {project.solution && (
            <Reveal className="mt-12">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
                {isAr ? "الحل" : "The Solution"}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-dark/70">{project.solution}</p>
            </Reveal>
          )}

          <Reveal className="mt-12">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
              {isAr ? "القدرات الرئيسية" : "Key Capabilities"}
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="rounded-full border border-primary/10 bg-white px-3.5 py-1.5 text-xs font-medium text-dark/60"
                >
                  {cap}
                </li>
              ))}
            </ul>
          </Reveal>

          {project.outcome && (
            <Reveal className="mt-12">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
                {isAr ? "النتيجة" : "Outcome"}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-dark/70">{project.outcome}</p>
            </Reveal>
          )}
        </div>
      </section>

      <section className="border-t border-primary/8 bg-light">
        <div className="container-px mx-auto max-w-7xl py-10">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {previous && (
              <Link
                href={withLocale(lang, `/case-studies/${previous.slug}`)}
                className="group flex items-center gap-3 rounded-2xl border border-primary/8 p-5 outline-none transition-colors duration-200 hover:border-secondary/25 focus-visible:border-secondary/25 focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <ArrowLeft className="h-4 w-4 shrink-0 text-dark/30 rtl:rotate-180 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-1 rtl:group-hover:translate-x-1" />
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wider text-dark/40">
                    {isAr ? "المشروع السابق" : "Previous case study"}
                  </p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-primary">{previous.title}</p>
                </div>
              </Link>
            )}
            {next && (
              <Link
                href={withLocale(lang, `/case-studies/${next.slug}`)}
                className="group flex items-center justify-end gap-3 rounded-2xl border border-primary/8 p-5 text-end outline-none transition-colors duration-200 hover:border-secondary/25 focus-visible:border-secondary/25 focus-visible:ring-2 focus-visible:ring-secondary sm:col-start-2"
              >
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wider text-dark/40">
                    {isAr ? "المشروع التالي" : "Next case study"}
                  </p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-primary">{next.title}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-dark/30 rtl:rotate-180 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className="container-px mx-auto max-w-7xl py-16 sm:py-20">
        <Reveal className="relative overflow-hidden rounded-[2.5rem] bg-primary-dark px-8 py-16 text-center text-white noise-overlay sm:px-16">
          <div className="mesh-gradient-dark absolute inset-0" />
          <div className="relative">
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-balance sm:text-4xl">
              {isAr ? "هل تفكر في منتج معقّد؟" : "Have a complex product in mind?"}
            </h2>
            <p className="mt-4 text-base text-white/55">{isAr ? "لنبنِه." : "Let's build it."}</p>
            <div className="mt-8 flex justify-center">
              <Button asChild variant="gold" size="lg">
                <Link href={withLocale(lang, "/contact")}>
                  {isAr ? "ابدأ مشروعك" : "Start a project"} <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                </Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
