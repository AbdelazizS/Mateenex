import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { StaggerGroup, StaggerItem, Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Mateenex engineering services: enterprise software, SaaS platforms, CRM, ERP, marketplace development, real estate platforms, AI automation, mobile apps, cloud infrastructure, and API development.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Engineering services that drive results"
        description="From real estate platforms to enterprise ERP, we cover the full stack — strategy, design, engineering, and long-term support."
      />

      <section className="section-py bg-light">
        <div className="container-px mx-auto max-w-7xl">
          <StaggerGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <StaggerItem key={service.title}>
                  <div
                    id={service.href.split("#")[1]}
                    className="group flex h-full scroll-mt-32 flex-col rounded-3xl border border-primary/8 bg-white p-7 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/6 text-primary transition-all duration-500 group-hover:bg-secondary group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-6 text-lg font-semibold text-primary">{service.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-dark/55">
                      {service.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>

          <Reveal className="mt-16 flex flex-col items-center justify-between gap-6 rounded-3xl bg-primary-dark px-8 py-10 text-center text-white sm:flex-row sm:text-left">
            <div>
              <h3 className="text-xl font-semibold">Not sure which service fits your project?</h3>
              <p className="mt-1.5 text-sm text-white/55">
                Book a discovery call and we&apos;ll help you map the right scope.
              </p>
            </div>
            <Button asChild variant="gold" size="lg" className="shrink-0">
              <Link href="/contact">
                Talk to Us <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
