import { Code2, Languages, ShieldCheck, LifeBuoy } from "lucide-react";
import type { WhyItem } from "@/types";
import type { Locale } from "@/lib/i18n-config";

export function getWhyMateenex(lang: Locale): WhyItem[] {
  const isAr = lang === "ar";
  return [
    {
      icon: Code2,
      title: isAr ? "هندسة برمجيات" : "Software Engineering",
      description: isAr
        ? "نصمم ونبني البرمجيات باستخدام ممارسات هندسية حديثة ومثبتة."
        : "We design and build software using modern, proven engineering practices.",
    },
    {
      icon: Languages,
      title: isAr ? "ثنائية اللغة أولاً" : "Bilingual First",
      description: isAr
        ? "دعم للعربية والإنجليزية مع خبرة حقيقية في RTL وLTR."
        : "Arabic & English support with proper RTL & LTR expertise.",
    },
    {
      icon: ShieldCheck,
      title: isAr ? "برمجيات للمؤسسات" : "Enterprise Software",
      description: isAr
        ? "أنظمة آمنة وقابلة للتوسع مبنية لعمليات الأعمال الحقيقية."
        : "Scalable, secure systems built for real business operations.",
    },
    {
      icon: LifeBuoy,
      title: isAr ? "دعم طويل المدى" : "Long-term Support",
      description: isAr
        ? "نبقى معك بعد الإطلاق من خلال الصيانة والتطوير المستمر."
        : "We remain involved after launch through maintenance and continued engineering.",
    },
  ];
}
