import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "@/components/sections/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Mateenex to discuss your enterprise software, SaaS, marketplace, or real estate platform project.",
};

const details = [
  { icon: MapPin, label: "Location", value: "Dubai, UAE" },
  { icon: Mail, label: "Email", value: "info@mateenex.com" },
  { icon: Phone, label: "Phone", value: "+971 50 123 4567" },
  { icon: Clock, label: "Response time", value: "Within 1 business day" },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's build something solid together"
        description="Tell us about your project and we'll get back to you within one business day with next steps."
      />

      <section className="section-py bg-light">
        <div className="container-px mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
            <Reveal>
              <div className="rounded-3xl border border-primary/8 bg-white p-8 shadow-soft">
                <h2 className="text-lg font-semibold text-primary">Contact details</h2>
                <ul className="mt-6 space-y-6">
                  {details.map((detail) => {
                    const Icon = detail.icon;
                    return (
                      <li key={detail.label} className="flex items-start gap-4">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span>
                          <span className="block text-xs font-medium uppercase tracking-wider text-dark/40">
                            {detail.label}
                          </span>
                          <span className="mt-0.5 block text-sm font-semibold text-primary">
                            {detail.value}
                          </span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
