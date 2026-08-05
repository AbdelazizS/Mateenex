import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";
import { cn } from "@/lib/utils";

const accentMap = {
  primary: { bg: "bg-primary", chip: "bg-white/15", line: "bg-white/25" },
  secondary: { bg: "bg-secondary", chip: "bg-white/15", line: "bg-white/25" },
  accent: { bg: "bg-primary-dark", chip: "bg-accent/20", line: "bg-accent/40" },
};

function ProductVisual({ accent }: { accent: keyof typeof accentMap }) {
  const a = accentMap[accent];
  return (
    <div className={cn("relative h-48 overflow-hidden rounded-t-3xl p-5", a.bg)}>
      <div className="mesh-gradient-dark absolute inset-0 opacity-40" />
      <div className="relative flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-white/25" />
        <span className="h-2 w-2 rounded-full bg-white/25" />
        <span className="h-2 w-2 rounded-full bg-white/25" />
      </div>
      <div className="relative mt-5 grid grid-cols-3 gap-2.5">
        <div className={cn("col-span-2 space-y-2 rounded-xl p-3", a.chip)}>
          <div className={cn("h-2 w-3/4 rounded-full", a.line)} />
          <div className={cn("h-2 w-1/2 rounded-full", a.line)} />
          <div className="mt-3 flex gap-1.5">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className={cn("h-8 flex-1 rounded-md", a.line)} style={{ opacity: 0.4 + i * 0.15 }} />
            ))}
          </div>
        </div>
        <div className={cn("space-y-2.5 rounded-xl p-3", a.chip)}>
          <div className={cn("mx-auto h-14 w-14 rounded-full border-4 border-white/20")} />
          <div className={cn("h-2 w-full rounded-full", a.line)} />
        </div>
      </div>
    </div>
  );
}

export function Products() {
  return (
    <section className="section-py relative overflow-hidden bg-primary-dark text-white noise-overlay">
      <div className="mesh-gradient-dark absolute inset-0" />
      <div className="container-px relative mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <Badge variant="dark">Featured Solutions</Badge>
            <h2 className="mt-5 max-w-xl text-4xl font-bold leading-tight tracking-tight text-balance sm:text-5xl">
              Digital products we are proud of
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Button asChild variant="outline">
              <Link href="/case-studies">
                View All Projects <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </Reveal>
        </div>

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3" stagger={0.12}>
          {products.map((product) => (
            <StaggerItem key={product.title}>
              <Link
                href={product.href}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-all duration-500 hover:-translate-y-1.5 hover:border-secondary/30 hover:shadow-lift"
              >
                <div className="overflow-hidden">
                  <div className="transition-transform duration-700 group-hover:scale-105">
                    <ProductVisual accent={product.accent} />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-secondary-light">
                    {product.tag}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-white">{product.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-white/50">
                    {product.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                    View Case Study
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
