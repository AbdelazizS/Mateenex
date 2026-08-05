import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";

export function Services() {
  return (
    <section id="services" className="section-py bg-light">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <Reveal>
            <Badge variant="light">What We Do</Badge>
            <h2 className="mt-5 max-w-xl text-4xl font-bold leading-tight tracking-tight text-primary text-balance sm:text-5xl">
              Engineering services that drive results
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col items-start gap-5 lg:items-end">
            <p className="max-w-sm text-sm leading-relaxed text-dark/55 lg:text-right">
              We combine deep technical expertise with industry knowledge to build
              software that solves real business problems and drives growth.
            </p>
            <Button asChild variant="dark">
              <Link href="/services">
                Explore All Services <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </Reveal>
        </div>

        <StaggerGroup
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.08}
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <StaggerItem key={service.title}>
                <Link
                  href={service.href}
                  className="group flex h-full flex-col rounded-3xl border border-primary/8 bg-white p-7 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:border-secondary/25 hover:shadow-lift"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/6 text-primary transition-all duration-500 group-hover:-rotate-6 group-hover:bg-secondary group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 text-base font-semibold text-primary">{service.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-dark/55">
                    {service.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-secondary">
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
