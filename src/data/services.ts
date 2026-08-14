import {
  Building2,
  ShoppingCart,
  Briefcase,
  Smartphone,
  Cloud,
  Bot,
  Network,
  LayoutGrid,
} from "lucide-react";
import type { ServiceItem, ServiceCategory } from "@/types";
import type { Locale } from "@/lib/i18n-config";

// Hrefs are bare (locale-agnostic) — consumers wrap them with withLocale().
// Kept as stable anchor ids on /services — also linked to from the
// Solutions mega menu (data/navigation.ts). Keep them unchanged when editing
// copy so neither breaks.
export function getServices(lang: Locale): ServiceItem[] {
  const isAr = lang === "ar";

  const realEstatePlatforms: ServiceItem = {
    index: "01",
    icon: Building2,
    title: isAr ? "منصات عقارية" : "Real Estate Platforms",
    description: isAr
      ? "منصات رقمية لعمليات العقارات والقوائم وإدارة العملاء والحجز وتجارب قائمة على الموقع الجغرافي."
      : "Digital platforms for property operations, listings, CRM, booking, and location-based experiences.",
    href: "/services#real-estate",
    capabilities: isAr
      ? ["إدارة الممتلكات", "إدارة العملاء", "القوائم", "الحجز", "الخرائط والموقع الجغرافي"]
      : ["Property Management", "CRM", "Listings", "Booking", "Maps & Geolocation"],
  };

  const marketplaceDevelopment: ServiceItem = {
    index: "02",
    icon: ShoppingCart,
    title: isAr ? "تطوير الأسواق الرقمية" : "Marketplace Development",
    description: isAr
      ? "أسواق رقمية قابلة للتوسع متعددة البائعين مع تجارة ومدفوعات ولوجستيات وأدوات تشغيلية."
      : "Scalable multi-vendor marketplaces with commerce, payments, logistics, and operational tooling.",
    href: "/services#marketplace",
    capabilities: isAr
      ? ["متعدد البائعين", "المدفوعات", "الطلبات", "اللوجستيات", "التحليلات"]
      : ["Multi-vendor", "Payments", "Orders", "Logistics", "Analytics"],
  };

  const businessSoftware: ServiceItem = {
    index: "03",
    icon: Briefcase,
    title: isAr ? "برمجيات الأعمال" : "Business Software",
    description: isAr
      ? "أنظمة أعمال مخصصة تربط العمليات والفرق وسير العمل والبيانات في منصة واحدة."
      : "Custom business systems that connect operations, teams, workflows, and data in one platform.",
    href: "/services#enterprise",
    capabilities: isAr
      ? ["إدارة العملاء", "تخطيط الموارد", "الموارد البشرية", "المخزون", "أتمتة سير العمل"]
      : ["CRM", "ERP", "HRMS", "Inventory", "Workflow Automation"],
  };

  const mobileApplications: ServiceItem = {
    index: "04",
    icon: Smartphone,
    title: isAr ? "تطبيقات الجوال" : "Mobile Applications",
    description: isAr
      ? "تطبيقات جوال عالية الأداء مصممة للعملاء والموظفين والمشغّلين وفرق العمل الميداني."
      : "High-performance mobile products designed for customers, employees, operators, and field teams.",
    href: "/services#mobile",
    capabilities: isAr ? ["iOS", "أندرويد", "Flutter", "React Native"] : ["iOS", "Android", "Flutter", "React Native"],
  };

  const cloudDevOps: ServiceItem = {
    index: "05",
    icon: Cloud,
    title: isAr ? "السحابة وDevOps" : "Cloud & DevOps",
    description: isAr
      ? "بنية تحتية وأنظمة نشر موثوقة مبنية للأداء والأمان والمراقبة والتوسع."
      : "Reliable infrastructure and deployment systems built for performance, security, observability, and scale.",
    href: "/services#cloud",
    capabilities: isAr
      ? ["بنية سحابية", "التكامل والنشر المستمر", "البنية التحتية", "المراقبة", "الأمان"]
      : ["Cloud Architecture", "CI/CD", "Infrastructure", "Monitoring", "Security"],
  };

  const aiAutomation: ServiceItem = {
    index: "06",
    icon: Bot,
    title: isAr ? "أتمتة الذكاء الاصطناعي" : "AI Automation",
    description: isAr
      ? "أنظمة ذكاء اصطناعي عملية تؤتمت الأعمال المتكررة وتسرّع القرارات وتحسّن العمليات."
      : "Practical AI systems that automate repetitive work, accelerate decisions, and improve business operations.",
    href: "/services#ai",
    capabilities: isAr
      ? ["وكلاء الذكاء الاصطناعي", "أتمتة سير العمل", "مساعدون ذكيون", "معالجة المستندات", "ذكاء الأعمال"]
      : ["AI Agents", "Workflow Automation", "AI Assistants", "Document Intelligence", "Business Intelligence"],
  };

  const apiDevelopment: ServiceItem = {
    index: "07",
    icon: Network,
    title: isAr ? "تطوير واجهات برمجة التطبيقات" : "API Development",
    description: isAr
      ? "واجهات برمجية آمنة وقابلة للتوسع وتكاملات تربط المنتجات والخدمات والبيانات والأنظمة الخارجية."
      : "Secure, scalable APIs and integrations that connect products, services, data, and third-party systems.",
    href: "/services#api",
    capabilities: isAr
      ? ["واجهات REST", "المصادقة", "التكاملات", "Webhooks", "بنية واجهات API"]
      : ["REST APIs", "Authentication", "Integrations", "Webhooks", "API Architecture"],
  };

  const saasPlatforms: ServiceItem = {
    index: "08",
    icon: LayoutGrid,
    title: isAr ? "منصات SaaS" : "SaaS Platforms",
    description: isAr
      ? "منصات برمجية متعددة المستأجرين مصممة هندسيًا للأمان والتوسع والموثوقية والنمو طويل المدى."
      : "Multi-tenant software platforms engineered for security, scalability, reliability, and long-term growth.",
    href: "/services#saas",
    capabilities: isAr
      ? ["تعدد المستأجرين", "الاشتراكات", "الفوترة", "التحكم بالأدوار", "قابلية التوسع"]
      : ["Multi-tenancy", "Subscriptions", "Billing", "RBAC", "Scalability"],
  };

  return [
    realEstatePlatforms,
    marketplaceDevelopment,
    businessSoftware,
    mobileApplications,
    cloudDevOps,
    aiAutomation,
    apiDevelopment,
    saasPlatforms,
  ];
}

// Grouped by capability, not just listed — this is what the homepage
// Services section renders, so it reads as an engineering capability
// portfolio rather than eight unrelated cards.
export function getServiceCategories(lang: Locale): ServiceCategory[] {
  const isAr = lang === "ar";
  const [
    realEstatePlatforms,
    marketplaceDevelopment,
    businessSoftware,
    mobileApplications,
    cloudDevOps,
    aiAutomation,
    apiDevelopment,
    saasPlatforms,
  ] = getServices(lang);

  return [
    {
      index: "01",
      title: isAr ? "منصات الأعمال" : "Business Platforms",
      items: [realEstatePlatforms, marketplaceDevelopment, businessSoftware, saasPlatforms],
    },
    {
      index: "02",
      title: isAr ? "المنتجات الرقمية" : "Digital Products",
      items: [mobileApplications, apiDevelopment],
    },
    {
      index: "03",
      title: isAr ? "البنية التحتية التقنية" : "Technology Infrastructure",
      items: [cloudDevOps],
    },
    {
      index: "04",
      title: isAr ? "الأتمتة الذكية" : "Intelligent Automation",
      items: [aiAutomation],
    },
  ];
}
