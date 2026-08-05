import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { faqs } from "@/data/faq";

export function Faq() {
  return (
    <section className="section-py bg-light">
      <div className="container-px mx-auto max-w-4xl">
        <Reveal className="text-center">
          <Badge variant="light" className="mx-auto">
            FAQ
          </Badge>
          <h2 className="mx-auto mt-5 max-w-xl text-4xl font-bold leading-tight tracking-tight text-primary text-balance sm:text-5xl">
            Frequently asked questions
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
