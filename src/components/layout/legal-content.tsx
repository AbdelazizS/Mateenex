import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import type { Locale } from "@/lib/i18n-config";

export interface LegalSection {
  title: string;
  body: ReactNode;
}

export function LegalContent({
  updated,
  sections,
  lang,
}: {
  updated: string;
  sections: LegalSection[];
  lang: Locale;
}) {
  const isAr = lang === "ar";
  return (
    <section className="section-py bg-light">
      <div className="container-px mx-auto max-w-3xl">
        <Reveal>
          <p className="text-sm text-dark/40">{isAr ? "آخر تحديث:" : "Last updated:"} {updated}</p>
          <div className="mt-10 space-y-12">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="text-xl font-semibold tracking-tight text-primary">{section.title}</h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-dark/60">{section.body}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
