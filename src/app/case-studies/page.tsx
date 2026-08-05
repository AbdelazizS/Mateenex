import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { products } from "@/data/products";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Explore Mateenex case studies across real estate CRM, marketplace platforms, and enterprise ERP systems.",
};

const accentMap = {
  primary: "bg-primary",
  secondary: "bg-secondary",
  accent: "bg-primary-dark",
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Case Studies"
        title="Digital products we're proud of"
        description="A look at the platforms we've engineered for real estate, marketplace, and enterprise clients."
      />

      <section className="section-py bg-light">
        <div className="container-px mx-auto max-w-7xl">
          <StaggerGroup className="grid grid-cols-1 gap-6 lg:grid-cols-3" stagger={0.12}>
            {products.map((product) => (
              <StaggerItem key={product.title}>
                <Link
                  href={product.href}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-primary/8 bg-white shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift"
                >
                  <div className={cn("relative h-44 overflow-hidden p-5", accentMap[product.accent])}>
                    <div className="mesh-gradient-dark absolute inset-0 opacity-40" />
                    <div className="relative grid grid-cols-3 gap-2">
                      <div className="col-span-2 space-y-2 rounded-xl bg-white/10 p-3">
                        <div className="h-2 w-3/4 rounded-full bg-white/25" />
                        <div className="h-2 w-1/2 rounded-full bg-white/25" />
                      </div>
                      <div className="rounded-xl bg-white/10 p-3">
                        <div className="mx-auto h-10 w-10 rounded-full border-4 border-white/20" />
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <span className="text-xs font-semibold uppercase tracking-wider text-secondary">
                      {product.tag}
                    </span>
                    <h3 className="mt-2 text-lg font-semibold text-primary">{product.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-dark/55">
                      {product.description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-secondary">
                      View details
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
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
