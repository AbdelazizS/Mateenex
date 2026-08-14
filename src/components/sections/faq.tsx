import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { getFaqs } from "@/data/faq";
import type { Locale } from "@/lib/i18n-config";
import type { Messages } from "@/messages";

export function Faq({ lang, t }: { lang: Locale; t: Messages }) {
  const faqs = getFaqs(lang);

  return (
    <section className="section-py bg-light">
      <div className="container-px mx-auto max-w-4xl">
        <Reveal className="text-center">
          <Badge variant="light" className="mx-auto">
            {t.home.faq.badge}
          </Badge>
          <h2 className="mx-auto mt-5 max-w-xl text-4xl font-bold leading-tight tracking-tight text-primary text-balance sm:text-5xl">
            {t.home.faq.heading}
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 rounded-3xl border border-primary/8 bg-white px-8 shadow-soft">
          <Accordion type="single" collapsible>
            {faqs.map((faq, i) => (
              <AccordionItem key={faq.question} value={`item-${i}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
