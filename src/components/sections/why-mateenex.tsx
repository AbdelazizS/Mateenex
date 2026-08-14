import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { getWhyMateenex } from "@/data/why-mateenex";
import type { Locale } from "@/lib/i18n-config";
import type { Messages } from "@/messages";

export function WhyMateenex({ lang, t }: { lang: Locale; t: Messages }) {
  const whyMateenex = getWhyMateenex(lang);

  return (
    <section className="section-py bg-light">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center lg:gap-16">
          <Reveal>
            <Badge variant="light">{t.home.whyMateenex.badge}</Badge>
            <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-primary text-balance sm:text-5xl">
              {t.home.whyMateenex.heading}
            </h2>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2" stagger={0.1}>
            {whyMateenex.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="group h-full rounded-3xl border border-primary/8 bg-white p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-card">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-base font-semibold text-primary">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-dark/55">{item.description}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
