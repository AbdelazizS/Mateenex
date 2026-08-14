import { Layers, Clock, Globe2, Boxes } from "lucide-react";
import type { StatItem } from "@/types";
import type { Locale } from "@/lib/i18n-config";

export function getStats(lang: Locale): StatItem[] {
  const isAr = lang === "ar";
  return [
    {
      icon: Layers,
      value: 22,
      suffix: "+",
      label: isAr ? "مشروعًا منجزًا" : "Projects Delivered",
      description: isAr ? "عبر مختلف القطاعات" : "Across industries",
    },
    {
      icon: Clock,
      value: 3,
      suffix: "+",
      label: isAr ? "سنوات في بناء البرمجيات" : "Years Building Software",
      description: isAr ? "ممارسة هندسية مستمرة" : "Continuous engineering practice",
    },
    {
      icon: Globe2,
      value: 4,
      suffix: "",
      label: isAr ? "أسواق نخدمها" : "Markets Served",
      description: isAr ? "الإمارات، السعودية، السودان، وعالميًا" : "UAE, KSA, Sudan, Global",
    },
    {
      icon: Boxes,
      value: 0,
      suffix: "",
      display: isAr ? "متعددة" : "Multiple",
      label: isAr ? "القطاعات ومجالات الأعمال" : "Industries & Business Domains",
      description: isAr ? "من العقارات إلى عمليات المؤسسات" : "Real estate to enterprise ops",
    },
  ];
}
