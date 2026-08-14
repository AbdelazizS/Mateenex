import { getStats } from "@/data/stats";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { CountUpOnView } from "@/components/motion/count-up";
import type { Locale } from "@/lib/i18n-config";

export function Stats({ lang }: { lang: Locale }) {
  const stats = getStats(lang);
  return (
    <section className="bg-light pb-20 pt-4 sm:pb-24">
      <div className="container-px mx-auto max-w-7xl">
        <StaggerGroup className="grid grid-cols-2 gap-4 lg:grid-cols-4" stagger={0.12}>
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <StaggerItem key={stat.label}>
                <div className="group h-full rounded-3xl border border-primary/8 bg-white p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-card">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary/10 text-secondary transition-colors group-hover:bg-secondary group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="mt-5 text-3xl font-bold text-primary sm:text-4xl">
                    {stat.display ? stat.display : <CountUpOnView end={stat.value} suffix={stat.suffix} />}
                  </div>
                  <p className="mt-1 text-sm font-medium text-dark/70">{stat.label}</p>
                  <p className="mt-0.5 text-xs text-dark/40">{stat.description}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
