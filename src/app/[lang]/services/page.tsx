import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { StaggerGroup, StaggerItem, Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { getServiceCategories } from "@/data/services";
import { isLocale, withLocale, buildAlternates } from "@/lib/i18n-config";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">): Promise<Metadata> {
  const { lang } = await params;
  const isAr = lang === "ar";
  return {
    title: isAr ? "الخدمات" : "Services",
    description: isAr
      ? "خدمات متينكس الهندسية: برمجيات المؤسسات، منصات SaaS، CRM، ERP، تطوير الأسواق الرقمية، منصات عقارية، أتمتة الذكاء الاصطناعي، تطبيقات الجوال، البنية السحابية، وتطوير واجهات برمجية."
      : "Mateenex engineering services: enterprise software, SaaS platforms, CRM, ERP, marketplace development, real estate platforms, AI automation, mobile apps, cloud infrastructure, and API development.",
    alternates: buildAlternates(lang, "/services"),
  };
}

export default async function ServicesPage({ params }: PageProps<"/[lang]/services">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const isAr = lang === "ar";
  const serviceCategories = getServiceCategories(lang);

  return (
    <>
      <PageHeader
        eyebrow={isAr ? "الخدمات" : "Services"}
        title={isAr ? "نهندس الأنظمة التي تشغّل أعمالك" : "We engineer the systems your business runs on"}
        description={
          isAr
            ? "من منصات العقارات إلى أنظمة ERP للمؤسسات، نغطي المسار الكامل — الاستراتيجية والتصميم والهندسة والدعم طويل المدى."
            : "From real estate platforms to enterprise ERP, we cover the full stack — strategy, design, engineering, and long-term support."
        }
      />

      <section className="section-py bg-light">
        <div className="container-px mx-auto max-w-7xl">
          <div className="flex flex-col gap-16">
            {serviceCategories.map((category) => (
              <div key={category.title}>
                <Reveal className="flex items-baseline gap-3 border-b border-primary/10 pb-3">
                  <span className="text-xs font-semibold tabular-nums text-secondary">
                    {category.index}
                  </span>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-dark/45">
                    {category.title}
                  </h2>
                </Reveal>

                <StaggerGroup className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
                  {category.items.map((service) => {
                    const Icon = service.icon;
                    return (
                      <StaggerItem key={service.title}>
                        <div
                          id={service.href.split("#")[1]}
                          className="group flex h-full scroll-mt-32 flex-col rounded-2xl border border-primary/8 bg-white p-6 transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-secondary/25 hover:shadow-card"
                        >
                          <div className="flex items-center justify-between">
                            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/10 text-primary/60 transition-colors duration-300 group-hover:border-secondary/30 group-hover:text-secondary">
                              <Icon className="h-5 w-5" />
                            </span>
                            <span className="text-xs font-semibold tabular-nums text-dark/25">
                              {service.index}
                            </span>
                          </div>

                          <h3 className="mt-5 text-base font-semibold text-primary">{service.title}</h3>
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
                        </div>
                      </StaggerItem>
                    );
                  })}
                </StaggerGroup>
              </div>
            ))}
          </div>

          <Reveal className="mt-20 flex flex-col items-center justify-between gap-6 rounded-3xl bg-primary-dark px-8 py-10 text-center text-white sm:flex-row sm:text-start">
            <div>
              <h3 className="text-xl font-semibold">
                {isAr ? "غير متأكد أي خدمة تناسب مشروعك؟" : "Not sure which service fits your project?"}
              </h3>
              <p className="mt-1.5 text-sm text-white/55">
                {isAr
                  ? "احجز مكالمة استكشافية وسنساعدك في تحديد النطاق المناسب."
                  : "Book a discovery call and we'll help you map the right scope."}
              </p>
            </div>
            <Button asChild variant="gold" size="lg" className="shrink-0">
              <Link href={withLocale(lang, "/contact")}>
                {isAr ? "تحدث معنا" : "Talk to Us"} <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
