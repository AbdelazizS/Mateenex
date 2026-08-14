import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { getCaseStudies } from "@/data/case-studies";
import { isLocale, withLocale, buildAlternates } from "@/lib/i18n-config";

export async function generateMetadata({ params }: PageProps<"/[lang]/case-studies">): Promise<Metadata> {
  const { lang } = await params;
  const isAr = lang === "ar";
  return {
    title: isAr ? "أعمالنا" : "Case Studies",
    description: isAr
      ? "برمجيات بُنيت لشركات حقيقية — منصات عقارية، أسواق رقمية، أنظمة مؤسسات، وغيرها، صممتها وهندستها متينكس."
      : "Software built for real businesses — real estate platforms, marketplaces, enterprise systems, and more, designed and engineered by Mateenex.",
    alternates: buildAlternates(lang, "/case-studies"),
  };
}

export default async function CaseStudiesPage({ params }: PageProps<"/[lang]/case-studies">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const isAr = lang === "ar";
  const caseStudies = getCaseStudies(lang);

  return (
    <>
      <PageHeader
        eyebrow={isAr ? "أعمالنا" : "Case Studies"}
        title={isAr ? "برمجيات بُنيت لشركات حقيقية." : "Software built for real businesses."}
        description={
          isAr
            ? "استكشف منصات وأنظمة أعمال وأسواقًا رقمية ومنتجات رقمية مختارة صممناها وهندسناها."
            : "Explore selected platforms, business systems, marketplaces, and digital products we've designed and engineered."
        }
      />

      <section className="section-py bg-light">
        <div className="container-px mx-auto max-w-7xl">
          <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {caseStudies.map((project, i) => (
              <StaggerItem key={project.slug}>
                <Link
                  href={withLocale(lang, `/case-studies/${project.slug}`)}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-primary/8 bg-white shadow-soft transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-secondary/25 hover:shadow-lift"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      priority={i < 3}
                      loading={i < 3 ? undefined : "lazy"}
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-secondary">
                      <span className="tabular-nums text-dark/25">{project.index}</span>
                      {project.industry}
                    </div>
                    <h3 className="mt-2 text-lg font-semibold text-primary">{project.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-dark/55">
                      {project.description}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {project.capabilities.slice(0, 3).map((cap) => (
                        <li
                          key={cap}
                          className="rounded-full border border-primary/10 px-2.5 py-1 text-[11px] text-dark/45"
                        >
                          {cap}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-secondary">
                      {isAr ? "عرض المشروع" : "View case study"}
                      <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </>
  );
}
