import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { ContactForm } from "@/components/sections/contact-form";
import { isLocale, buildAlternates, type Locale } from "@/lib/i18n-config";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  const isAr = lang === "ar";
  return {
    title: isAr ? "تواصل معنا" : "Contact",
    description: isAr
      ? "تواصل مع متينكس لمناقشة مشروع برمجيات مؤسستك أو منصة SaaS أو سوق رقمي أو منصة عقارية."
      : "Get in touch with Mateenex to discuss your enterprise software, SaaS, marketplace, or real estate platform project.",
    alternates: buildAlternates(lang, "/contact"),
  };
}

const WHATSAPP_NUMBER = "971501234567";

function getChannels(lang: Locale) {
  const isAr = lang === "ar";
  return [
    {
      icon: Mail,
      label: isAr ? "البريد الإلكتروني" : "Email",
      value: "info@mateenex.com",
      href: "mailto:info@mateenex.com",
    },
    {
      icon: SiWhatsapp,
      label: "WhatsApp",
      value: "+971 50 123 4567",
      href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        isAr ? "مرحبًا متينكس، أود مناقشة مشروع." : "Hi Mateenex, I'd like to discuss a project."
      )}`,
      external: true,
    },
    {
      icon: Phone,
      label: isAr ? "الهاتف" : "Phone",
      value: "+971 50 123 4567",
      href: "tel:+971501234567",
    },
    {
      icon: MapPin,
      label: isAr ? "الموقع" : "Location",
      value: isAr ? "دبي، الإمارات" : "Dubai, UAE",
    },
  ];
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const isAr = lang === "ar";
  const channels = getChannels(lang);

  return (
    <>
      <PageHeader
        eyebrow={isAr ? "تواصل معنا" : "Contact"}
        title={isAr ? "لنبنِ شيئًا متينًا معًا" : "Let's build something solid together"}
        description={
          isAr
            ? "أخبرنا عن مشروعك وسنعاود التواصل خلال يوم عمل واحد — أو تواصل معنا مباشرة عبر واتساب أو البريد الإلكتروني أو الهاتف."
            : "Tell us about your project and we'll get back to you within one business day — or reach out directly on WhatsApp, email, or phone."
        }
      />

      <section className="section-py bg-light">
        <div className="container-px mx-auto max-w-7xl">
          <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.06}>
            {channels.map((channel) => {
              const Icon = channel.icon;
              const content = (
                <div className="group flex h-full flex-col rounded-2xl border border-primary/8 bg-white p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-secondary/25 hover:shadow-card">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary/10 text-secondary transition-colors duration-300 group-hover:bg-secondary group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="mt-4 text-xs font-medium uppercase tracking-wider text-dark/40">
                    {channel.label}
                  </span>
                  <span className="mt-1 text-sm font-semibold text-primary">
                    {channel.value}
                  </span>
                  {"href" in channel && channel.href && (
                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-secondary opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      {channel.icon === SiWhatsapp ? (isAr ? "تحدث الآن" : "Chat now") : isAr ? "تواصل" : "Reach out"}
                      <ArrowUpRight className="h-3 w-3 rtl:-scale-x-100" />
                    </span>
                  )}
                </div>
              );

              return (
                <StaggerItem key={channel.label}>
                  {"href" in channel && channel.href ? (
                    <Link
                      href={channel.href}
                      target={"external" in channel && channel.external ? "_blank" : undefined}
                      rel={"external" in channel && channel.external ? "noopener noreferrer" : undefined}
                      className="block h-full outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 rounded-2xl"
                    >
                      {content}
                    </Link>
                  ) : (
                    content
                  )}
                </StaggerItem>
              );
            })}
          </StaggerGroup>

          <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <Reveal>
              <div className="rounded-3xl border border-primary/8 bg-white p-8 shadow-soft">
                <h2 className="text-lg font-semibold text-primary">
                  {isAr ? "ماذا يحدث بعد ذلك؟" : "What happens next?"}
                </h2>
                <ul className="mt-6 space-y-6">
                  <li className="flex items-start gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-sm font-bold text-secondary">
                      1
                    </span>
                    <span className="pt-1 text-sm leading-relaxed text-dark/60">
                      {isAr
                        ? "نراجع تفاصيل مشروعك ونرد خلال يوم عمل واحد."
                        : "We review your project details and respond within one business day."}
                    </span>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-sm font-bold text-secondary">
                      2
                    </span>
                    <span className="pt-1 text-sm leading-relaxed text-dark/60">
                      {isAr
                        ? "نحدد مكالمة قصيرة لفهم أهدافك ونطاق مشروعك."
                        : "We schedule a short call to understand your goals and scope."}
                    </span>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-sm font-bold text-secondary">
                      3
                    </span>
                    <span className="pt-1 text-sm leading-relaxed text-dark/60">
                      {isAr
                        ? "تحصل على عرض واضح — النطاق والجدول الزمني والخطوات التالية."
                        : "You get a clear proposal — scope, timeline, and next steps."}
                    </span>
                  </li>
                </ul>

                <div className="mt-8 flex items-center gap-2.5 border-t border-primary/8 pt-6 text-sm text-dark/55">
                  <Clock className="h-4 w-4 shrink-0 text-secondary" />
                  {isAr ? "زمن الرد: خلال يوم عمل واحد" : "Response time: within 1 business day"}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <ContactForm lang={lang} />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
