import { Reveal } from "@/components/motion/reveal";
import { Marquee } from "@/components/motion/marquee";
import { clientLogos } from "@/data/why-mateenex";

export function ClientLogos() {
  return (
    <section className="border-b border-primary/6 bg-light py-14">
      <div className="container-px mx-auto max-w-7xl">
        <Reveal className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-dark/35">
            Trusted by ambitious businesses
          </p>
        </Reveal>
      </div>

      <div className="mt-8">
        <Marquee
          items={clientLogos.map((name) => (
            <span
              key={name}
              className="select-none text-lg font-bold tracking-wide text-primary/25 transition-colors hover:text-primary/50 sm:text-xl"
            >
              {name}
            </span>
          ))}
        />
      </div>
    </section>
  );
}
