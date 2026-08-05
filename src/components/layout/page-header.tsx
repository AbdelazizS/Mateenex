import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
}

export function PageHeader({ eyebrow, title, description, children }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-primary-dark pb-20 pt-40 text-white noise-overlay sm:pb-28 sm:pt-48">
      <div className="mesh-gradient-dark absolute inset-0" />
      <div className="container-px relative mx-auto max-w-7xl">
        <Reveal>
          <Badge variant="dark">{eyebrow}</Badge>
          <h1 className="mt-6 max-w-2xl text-4xl font-bold leading-tight tracking-tight text-balance sm:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/55">{description}</p>
          )}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
