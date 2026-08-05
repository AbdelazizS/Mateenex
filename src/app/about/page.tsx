import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { CountUpOnView } from "@/components/motion/count-up";
import { whyMateenex } from "@/data/why-mateenex";
import { stats } from "@/data/stats";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Mateenex is a Dubai-based software development agency engineering enterprise-grade platforms for real estate, marketplace, and startup businesses across the GCC.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="Built by engineers who care about the long run"
        description="Mateenex means solid, reliable, built to last — and that's the standard we hold every line of code to. We're a Dubai-based software engineering agency helping ambitious businesses across the UAE, Saudi Arabia, and the GCC build platforms that scale."
      />

      <section className="section-py bg-light">
        <div className="container-px mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <Badge variant="light">Our Story</Badge>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-primary text-balance sm:text-4xl">
                From freelance engineering to a full-service agency
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-dark/60">
                <p>
                  Mateenex started with a simple frustration: too much enterprise software in
                  the region felt fragile — slow to change, expensive to maintain, and built
                  without a long-term view. We set out to build the opposite.
                </p>
                <p>
                  Today we work with real estate companies, marketplace founders, and
                  enterprise teams who need software that holds up under real usage — not
                  just a polished demo. Every engagement is treated as a long-term
                  partnership, not a one-off delivery.
                </p>
                <p>
                  We're bilingual by design — Arabic and English, RTL and LTR — because our
                  clients and their customers operate across both.
                </p>
              </div>
            </Reveal>

            <StaggerGroup className="grid grid-cols-2 gap-4" stagger={0.1}>
              {stats.map((stat) => (
                <StaggerItem key={stat.label}>
                  <div className="rounded-3xl border border-primary/8 bg-white p-6 shadow-soft">
                    <div className="text-3xl font-bold text-primary sm:text-4xl">
                      <CountUpOnView end={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="mt-1 text-sm font-medium text-dark/70">{stat.label}</p>
                    <p className="mt-0.5 text-xs text-dark/40">{stat.description}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      <section className="section-py bg-primary-dark text-white noise-overlay relative overflow-hidden">
        <div className="mesh-gradient-dark absolute inset-0" />
        <div className="container-px relative mx-auto max-w-7xl">
          <Reveal className="text-center">
            <Badge variant="dark" className="mx-auto">
              Our Values
            </Badge>
            <h2 className="mx-auto mt-5 max-w-xl text-4xl font-bold leading-tight tracking-tight text-balance">
              What guides how we build
            </h2>
          </Reveal>

          <StaggerGroup className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
            {whyMateenex.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="h-full rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary/15 text-secondary-light">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-base font-semibold text-white">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/50">{item.description}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      <section id="careers" className="section-py bg-light">
        <div className="container-px mx-auto max-w-4xl text-center">
          <Reveal>
            <Badge variant="light" className="mx-auto">
              Careers
            </Badge>
            <h2 className="mx-auto mt-5 max-w-xl text-3xl font-bold leading-tight tracking-tight text-primary text-balance sm:text-4xl">
              We're always looking for solid engineers
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-dark/55">
              We don't have open roles listed right now, but we're always happy to hear from
              strong engineers and designers based in the UAE and GCC. Reach out via our
              contact page and tell us what you build.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
