import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { NewsletterForm } from "@/components/layout/newsletter-form";
import { withLocale, type Locale } from "@/lib/i18n-config";
import type { Messages } from "@/messages";

function getServiceLinks(lang: Locale) {
  const isAr = lang === "ar";
  return [
    { label: isAr ? "تطوير البرمجيات" : "Software Development", href: withLocale(lang, "/services#saas") },
    { label: isAr ? "تطبيقات الجوال" : "Mobile Apps", href: withLocale(lang, "/services#mobile") },
    { label: isAr ? "CRM / ERP" : "CRM / ERP", href: withLocale(lang, "/services#enterprise") },
    { label: isAr ? "أتمتة الذكاء الاصطناعي" : "AI Automation", href: withLocale(lang, "/services#ai") },
    { label: isAr ? "الحلول السحابية" : "Cloud Solutions", href: withLocale(lang, "/services#cloud") },
    { label: "DevOps", href: withLocale(lang, "/services#cloud") },
  ];
}

function getSolutionLinks(lang: Locale) {
  const isAr = lang === "ar";
  return [
    { label: isAr ? "العقارات" : "Real Estate", href: withLocale(lang, "/services#real-estate") },
    { label: isAr ? "الأسواق الرقمية" : "Marketplace", href: withLocale(lang, "/services#marketplace") },
    { label: isAr ? "برمجيات الأعمال" : "Business Software", href: withLocale(lang, "/services#enterprise") },
    { label: isAr ? "الشركات الناشئة" : "Startups", href: withLocale(lang, "/case-studies") },
    { label: isAr ? "المؤسسات" : "Enterprise", href: withLocale(lang, "/case-studies") },
  ];
}

function getCompanyLinks(lang: Locale, t: Messages) {
  return [
    { label: t.footer.aboutUs, href: withLocale(lang, "/about") },
    { label: t.nav.caseStudies, href: withLocale(lang, "/case-studies") },
    { label: t.footer.careers, href: withLocale(lang, "/about#careers") },
    { label: t.nav.contact, href: withLocale(lang, "/contact") },
  ];
}

export function Footer({ lang, t }: { lang: Locale; t: Messages }) {
  return (
    <footer className="relative overflow-hidden bg-primary-dark text-white/70">
      <div className="mesh-gradient-dark absolute inset-0 opacity-60" />
      <div className="container-px relative mx-auto max-w-7xl pt-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo theme="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/50">{t.footer.tagline}</p>
          </div>

          <FooterColumn title={t.footer.services} links={getServiceLinks(lang)} />
          <FooterColumn title={t.footer.solutions} links={getSolutionLinks(lang)} />
          <FooterColumn title={t.footer.company} links={getCompanyLinks(lang, t)} />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 border-t border-white/8 pb-14 pt-10 lg:grid-cols-2 lg:items-center">
          <ul className="flex flex-col gap-3 text-sm text-white/50 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-3">
            <li className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 shrink-0 text-secondary-light" />
              {t.common.dubaiUae}
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-secondary-light" />
              info@mateenex.com
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-secondary-light" />
              +971 50 123 4567
            </li>
          </ul>

          <div className="lg:justify-self-end">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              {t.footer.stayUpdated}
            </h4>
            <p className="mt-2 text-sm text-white/50">{t.footer.stayUpdatedBody}</p>
            <NewsletterForm lang={lang} />
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/8 py-8 text-xs text-white/40 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Mateenex. {t.footer.allRightsReserved}
          </p>
          <div className="flex gap-6">
            <Link href={withLocale(lang, "/privacy")} className="transition-colors hover:text-white/70">
              {t.footer.privacyPolicy}
            </Link>
            <Link href={withLocale(lang, "/terms")} className="transition-colors hover:text-white/70">
              {t.footer.termsOfService}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h4 className="text-sm font-semibold uppercase tracking-wider text-white">{title}</h4>
      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className="text-sm text-white/50 transition-colors hover:text-secondary-light">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
