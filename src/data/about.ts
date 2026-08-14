import {
  Code2,
  Smartphone,
  Bot,
  Cloud,
  Database,
  Building2,
  Briefcase,
  ShoppingCart,
  LayoutGrid,
  Workflow,
  Network,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ProcessStep, WhyItem } from "@/types";
import type { Locale } from "@/lib/i18n-config";

export function getWhatWeBuild(lang: Locale): { icon: LucideIcon; label: string }[] {
  const isAr = lang === "ar";
  return [
    { icon: Briefcase, label: isAr ? "منصات الأعمال" : "Business platforms" },
    { icon: Database, label: isAr ? "أنظمة CRM وERP" : "CRM & ERP systems" },
    { icon: Building2, label: isAr ? "تقنية العقارات" : "Real estate technology" },
    { icon: ShoppingCart, label: isAr ? "أسواق رقمية متعددة البائعين" : "Multi-vendor marketplaces" },
    { icon: LayoutGrid, label: isAr ? "منتجات SaaS" : "SaaS products" },
    { icon: Smartphone, label: isAr ? "تطبيقات الجوال" : "Mobile applications" },
    { icon: Bot, label: isAr ? "سير عمل مدعوم بالذكاء الاصطناعي" : "AI-powered workflows" },
    { icon: Workflow, label: isAr ? "أتمتة الأعمال" : "Business automation" },
    { icon: Network, label: isAr ? "واجهات برمجية وتكاملات" : "APIs and integrations" },
    { icon: Cloud, label: isAr ? "بنية تحتية سحابية" : "Cloud infrastructure" },
  ];
}

export function getHowWeWork(lang: Locale): ProcessStep[] {
  const isAr = lang === "ar";
  return [
    {
      index: "01",
      title: isAr ? "الفهم" : "Understand",
      description: isAr
        ? "نبدأ بفهم أعمالك ومستخدميك وسير عملك ومتطلباتك التقنية."
        : "We start by understanding your business, users, workflows, and technical requirements.",
    },
    {
      index: "02",
      title: isAr ? "التصميم" : "Design",
      description: isAr
        ? "نحوّل المتطلبات إلى تجارب منتج واضحة وبنية معمارية ومواصفات تقنية."
        : "We turn requirements into clear product experiences, architecture, and technical specifications.",
    },
    {
      index: "03",
      title: isAr ? "الهندسة" : "Engineer",
      description: isAr
        ? "يبني فريقنا المنتج باستخدام ممارسات هندسية حديثة واختبارات وأمان وبنية قابلة للتوسع."
        : "Our team builds the product using modern engineering practices, testing, security, and scalable architecture.",
    },
    {
      index: "04",
      title: isAr ? "الإطلاق" : "Launch",
      description: isAr
        ? "ننشر ونراقب ونجهّز النظام للمستخدمين الحقيقيين وعمليات الأعمال الفعلية."
        : "We deploy, monitor, and prepare the system for real users and real business operations.",
    },
    {
      index: "05",
      title: isAr ? "التحسين" : "Improve",
      description: isAr
        ? "بعد الإطلاق، نواصل تحسين المنتج بناءً على الاستخدام والملاحظات وأولويات الأعمال."
        : "After launch, we continue improving the product based on usage, feedback, and business priorities.",
    },
  ];
}

export function getEngineeringCapabilities(lang: Locale): WhyItem[] {
  const isAr = lang === "ar";
  return [
    {
      icon: Code2,
      title: isAr ? "هندسة البرمجيات" : "Software Engineering",
      description: isAr
        ? "تطبيقات ويب، أنظمة خلفية، واجهات برمجية، تكاملات، ومنصات مؤسسية."
        : "Web applications, backend systems, APIs, integrations, and enterprise platforms.",
    },
    {
      icon: Smartphone,
      title: isAr ? "تطوير الجوال" : "Mobile Development",
      description: isAr
        ? "تطبيقات iOS وأندرويد باستخدام تقنيات حديثة متعددة المنصات وأصلية."
        : "iOS and Android applications using modern cross-platform and native technologies.",
    },
    {
      icon: Bot,
      title: isAr ? "الذكاء الاصطناعي والأتمتة" : "AI & Automation",
      description: isAr
        ? "مساعدون ذكاء اصطناعي، سير عمل ذكي، وكلاء، معالجة مستندات، وأتمتة الأعمال."
        : "AI assistants, intelligent workflows, agents, document processing, and business automation.",
    },
    {
      icon: Cloud,
      title: isAr ? "السحابة وDevOps" : "Cloud & DevOps",
      description: isAr
        ? "بنية سحابية، تكامل ونشر مستمر، بنية تحتية، نشر، مراقبة، وموثوقية."
        : "Cloud architecture, CI/CD, infrastructure, deployment, monitoring, and reliability.",
    },
    {
      icon: Database,
      title: isAr ? "البيانات والتكاملات" : "Data & Integrations",
      description: isAr
        ? "تدفقات بيانات الأعمال، تكاملات الأطراف الثالثة، واجهات برمجية، تحليلات، وربط الأنظمة."
        : "Business data flows, third-party integrations, APIs, analytics, and system connectivity.",
    },
    {
      icon: Building2,
      title: isAr ? "أنظمة المؤسسات" : "Enterprise Systems",
      description: isAr
        ? "إدارة العملاء، تخطيط الموارد، الموارد البشرية، المخزون، وإدارة سير العمل والمنصات التشغيلية."
        : "CRM, ERP, HRMS, inventory, workflow management, and operational platforms.",
    },
  ];
}

export function getWhyMateenexDetailed(lang: Locale): ProcessStep[] {
  const isAr = lang === "ar";
  return [
    {
      index: "01",
      title: isAr ? "هندسة تبدأ بالأعمال" : "Business-first engineering",
      description: isAr ? "نبدأ بمشكلة الأعمال، لا بالتقنية." : "We start with the business problem, not the technology.",
    },
    {
      index: "02",
      title: isAr ? "مبنية للعمليات الحقيقية" : "Built for real operations",
      description: isAr ? "نصمم الأنظمة حول الطريقة الفعلية التي تعمل بها الفرق." : "We design systems around how teams actually work.",
    },
    {
      index: "03",
      title: isAr ? "تقنية حديثة" : "Modern technology",
      description: isAr
        ? "نستخدم أطر عمل حديثة وبنية سحابية وواجهات برمجية وأتمتة وذكاءً اصطناعيًا حيث تخلق قيمة حقيقية."
        : "We use modern frameworks, cloud infrastructure, APIs, automation, and AI where they create real value.",
    },
    {
      index: "04",
      title: isAr ? "ثنائية اللغة بالتصميم" : "Bilingual by design",
      description: isAr
        ? "تجارب عربية وإنجليزية، مع تطبيق صحيح لـ RTL وLTR."
        : "Arabic and English experiences, including proper RTL and LTR implementation.",
    },
    {
      index: "05",
      title: isAr ? "شراكة طويلة المدى" : "Long-term partnership",
      description: isAr
        ? "يمكننا البقاء متواصلين بعد الإطلاق من خلال الصيانة والتحسينات والدعم الهندسي المستمر."
        : "We can remain involved after launch through maintenance, improvements, and continued engineering support.",
    },
  ];
}

export function getEngineeringPrinciples(lang: Locale): ProcessStep[] {
  const isAr = lang === "ar";
  return [
    {
      index: "01",
      title: isAr ? "حل المشكلة الصحيحة" : "Solve the right problem",
      description: isAr
        ? "تبدأ البرمجيات الجيدة بفهم المشكلة قبل اختيار التقنية."
        : "Good software starts with understanding the problem before choosing the technology.",
    },
    {
      index: "02",
      title: isAr ? "السيطرة على التعقيد" : "Keep complexity under control",
      description: isAr
        ? "نفضّل البنية الواضحة، والكود القابل للصيانة، والأنظمة التي تفهمها الفرق."
        : "We prefer clear architecture, maintainable code, and systems that teams can understand.",
    },
    {
      index: "03",
      title: isAr ? "البناء للمستخدمين الحقيقيين" : "Build for real users",
      description: isAr
        ? "ينجح المنتج عندما يستطيع الناس فعليًا استخدامه لإنجاز عملهم."
        : "A product is successful when people can actually use it to get their work done.",
    },
    {
      index: "04",
      title: isAr ? "الأمان مهم" : "Security matters",
      description: isAr
        ? "الأمان والصلاحيات وحماية البيانات جزء من التصميم منذ اليوم الأول، لا إصلاحات تُضاف لاحقًا."
        : "Security, permissions, data protection, and reliability are part of engineering — not an afterthought.",
    },
    {
      index: "05",
      title: isAr ? "المساءلة المستمرة" : "Stay accountable",
      description: isAr
        ? "نتواصل بوضوح، ونتحمل المسؤولية، ونبقى متواصلين طوال المشروع."
        : "We communicate clearly, take ownership, and remain involved throughout the project.",
    },
    {
      index: "06",
      title: isAr ? "التفكير بعد الإطلاق" : "Think beyond launch",
      description: isAr
        ? "البرمجيات تتطور باستمرار، لذلك نبنيها منذ البداية بشكل يسهّل تعديلها لاحقًا."
        : "Software is a product that evolves. We build with future changes in mind.",
    },
  ];
}
