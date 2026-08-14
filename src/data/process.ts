import type { ProcessStep } from "@/types";
import type { Locale } from "@/lib/i18n-config";

export function getProcessSteps(lang: Locale): ProcessStep[] {
  const isAr = lang === "ar";
  return [
    { index: "01", title: isAr ? "الاكتشاف" : "Discovery", description: isAr ? "نفهم أعمالك وأهدافك." : "We understand your business and goals." },
    { index: "02", title: isAr ? "الاستراتيجية" : "Strategy", description: isAr ? "نخطط للحل المناسب لك." : "We plan the right solution for you." },
    { index: "03", title: isAr ? "التصميم" : "Design", description: isAr ? "نصمم واجهات بديهية وجذابة." : "We design intuitive and engaging UI/UX." },
    { index: "04", title: isAr ? "التطوير" : "Development", description: isAr ? "نبني بجودة وأفضل الممارسات." : "We build with quality and best practices." },
    { index: "05", title: isAr ? "الاختبار" : "Testing", description: isAr ? "نضمن الجودة عبر اختبارات دقيقة." : "We ensure quality through rigorous QA." },
    { index: "06", title: isAr ? "الإطلاق" : "Deployment", description: isAr ? "ننشر بأمان في بيئة الإنتاج." : "We deploy securely to production." },
    { index: "07", title: isAr ? "النمو" : "Growth", description: isAr ? "ندعمك ونساعدك على التوسع." : "We support and help you scale." },
  ];
}
