import {
  Building2,
  Users2,
  Boxes,
  ShoppingCart,
  Landmark,
  Smartphone,
  Bot,
  Cloud,
  Hotel,
  HeartPulse,
  Truck,
  Store,
  BadgeDollarSign,
  GraduationCap,
  Factory,
} from "lucide-react";
import type { SimpleNavLink, MegaMenuConfig, MegaMenuLinkItem } from "@/types/navigation";
import { withLocale, type Locale } from "@/lib/i18n-config";
import type { Messages } from "@/messages";


export function getSimpleLinks(lang: Locale, t: Messages): SimpleNavLink[] {
  return [
    { label: t.nav.caseStudies, href: withLocale(lang, "/case-studies") },
    { label: t.nav.about, href: withLocale(lang, "/about") },
    { label: t.nav.contact, href: withLocale(lang, "/contact") },
  ];
}

export function getSolutionsMenu(lang: Locale, t: Messages): MegaMenuConfig {
  const isAr = lang === "ar";
  return {
    key: "solutions",
    label: t.nav.solutions,
    columns: 2,
    items: [
      {
        icon: Landmark,
        title: isAr ? "برمجيات المؤسسات" : "Enterprise Software",
        description: isAr ? "أدوات ومنصات داخلية مبنية للتوسع." : "Internal tools and platforms built for scale.",
        href: withLocale(lang, "/services#enterprise"),
      },
      {
        icon: Users2,
        title: isAr ? "إدارة علاقات العملاء" : "CRM",
        description: isAr ? "قنوات المبيعات والعملاء المحتملين وبيانات العملاء في نظام واحد." : "Pipelines, leads, and customer data in one system.",
        href: withLocale(lang, "/services#enterprise"),
      },
      {
        icon: Boxes,
        title: isAr ? "تخطيط موارد المؤسسات" : "ERP",
        description: isAr ? "العمليات والمالية والمخزون في نظام موحّد." : "Operations, finance, and inventory, unified.",
        href: withLocale(lang, "/services#enterprise"),
      },
      {
        icon: ShoppingCart,
        title: isAr ? "تطوير الأسواق الرقمية" : "Marketplace Development",
        description: isAr ? "تجارة متعددة البائعين مع مدفوعات مدمجة." : "Multi-vendor commerce with payments built in.",
        href: withLocale(lang, "/services#marketplace"),
      },
      {
        icon: Building2,
        title: isAr ? "منصات عقارية" : "Real Estate Platforms",
        description: isAr ? "القوائم وإدارة العملاء ومحركات الحجز." : "Listings, CRM, and booking engines.",
        href: withLocale(lang, "/services#real-estate"),
      },
      {
        icon: Smartphone,
        title: isAr ? "تطبيقات الجوال" : "Mobile Apps",
        description: isAr ? "تطبيقات أصلية ومتعددة المنصات، مبنية لتدوم." : "Native and cross-platform, built to last.",
        href: withLocale(lang, "/services#mobile"),
      },
      {
        icon: Bot,
        title: isAr ? "أتمتة الذكاء الاصطناعي" : "AI Automation",
        description: isAr ? "أتمتة سير العمل والعمليات القابلة للتوسع." : "Workflow and process automation that scales.",
        href: withLocale(lang, "/services#ai"),
      },
      {
        icon: Cloud,
        title: isAr ? "السحابة وDevOps" : "Cloud & DevOps",
        description: isAr ? "البنية التحتية والنشر المستمر والمراقبة." : "Infrastructure, CI/CD, and monitoring.",
        href: withLocale(lang, "/services#cloud"),
      },
    ] satisfies MegaMenuLinkItem[],
    featured: {
      eyebrow: isAr ? "غير متأكد من أين تبدأ؟" : "Not sure where to start?",
      title: isAr ? "احجز مكالمة استكشافية" : "Book a Discovery Call",
      description: isAr ? "30 دقيقة لتحديد مشروعك والنطاق المناسب له." : "30 minutes to map your project and the right scope for it.",
      ctaLabel: isAr ? "احجز مكالمة" : "Book a call",
      href: withLocale(lang, "/contact"),
    },
  };
}

export function getIndustriesMenu(lang: Locale, t: Messages): MegaMenuConfig {
  const isAr = lang === "ar";
  return {
    key: "industries",
    label: t.nav.industries,
    columns: 1,
    items: [
      { icon: Hotel, title: isAr ? "العقارات" : "Real Estate", description: isAr ? "القوائم وإدارة العملاء ومنصات الحجز." : "Listings, CRM, and booking platforms.", href: withLocale(lang, "/services") },
      { icon: HeartPulse, title: isAr ? "الرعاية الصحية" : "Healthcare", description: isAr ? "سجلات المرضى وتنسيق الرعاية." : "Patient records and care coordination.", href: withLocale(lang, "/services") },
      { icon: Truck, title: isAr ? "الخدمات اللوجستية" : "Logistics", description: isAr ? "الأسطول والمسارات وأنظمة المستودعات." : "Fleet, routing, and warehouse systems.", href: withLocale(lang, "/services") },
      { icon: Store, title: isAr ? "التجزئة" : "Retail", description: isAr ? "المتاجر والمخزون وتكامل نقاط البيع." : "Storefronts, inventory, and POS integration.", href: withLocale(lang, "/services") },
      { icon: BadgeDollarSign, title: isAr ? "التمويل" : "Finance", description: isAr ? "التقارير والامتثال وأدوات المكتب الخلفي." : "Reporting, compliance, and back-office tools.", href: withLocale(lang, "/services") },
      { icon: GraduationCap, title: isAr ? "التعليم" : "Education", description: isAr ? "منصات التعلم وأنظمة الطلاب." : "Learning platforms and student systems.", href: withLocale(lang, "/services") },
      { icon: Factory, title: isAr ? "التصنيع" : "Manufacturing", description: isAr ? "تتبع الإنتاج وسلسلة التوريد." : "Production tracking and supply chain tools.", href: withLocale(lang, "/services") },
    ] satisfies MegaMenuLinkItem[],
  };
}

export function getMegaMenus(lang: Locale, t: Messages): MegaMenuConfig[] {
  return [getSolutionsMenu(lang, t), getIndustriesMenu(lang, t)];
}
