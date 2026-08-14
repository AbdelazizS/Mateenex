import type { FaqItem } from "@/types";
import type { Locale } from "@/lib/i18n-config";

export function getFaqs(lang: Locale): FaqItem[] {
  const isAr = lang === "ar";
  return [
    {
      question: isAr ? "ما هي القطاعات التي تعمل معها متينكس؟" : "What industries does Mateenex work with?",
      answer: isAr
        ? "نبني برمجيات لشركات العقارات، والأسواق الرقمية، والمؤسسات، والشركات الناشئة في الإمارات والسعودية ودول الخليج — إضافة إلى عملاء مختارين حول العالم."
        : "We build software for real estate companies, marketplace businesses, enterprises, and startups across the UAE, Saudi Arabia, and the wider Gulf region — plus select clients globally.",
    },
    {
      question: isAr ? "كم يستغرق المشروع النموذجي؟" : "How long does a typical project take?",
      answer: isAr
        ? "تستغرق معظم المشاريع من 8 إلى 16 أسبوعًا للإطلاق الأولي، حسب النطاق. المنصات المؤسسية والأسواق الرقمية ذات التكاملات المعقدة قد تستغرق وقتًا أطول — نحدد ذلك بدقة خلال مرحلة الاكتشاف."
        : "Most engagements run 8–16 weeks for an initial launch, depending on scope. Enterprise platforms and marketplaces with complex integrations can take longer — we scope this precisely during Discovery.",
    },
    {
      question: isAr ? "هل تدعمون الواجهات بالعربية والإنجليزية؟" : "Do you support Arabic and English interfaces?",
      answer: isAr
        ? "نعم. الدعم ثنائي اللغة مع معالجة صحيحة لـ RTL وLTR مدمج في عملية الهندسة لدينا منذ اليوم الأول، وليس إضافة لاحقة."
        : "Yes. Bilingual support with proper RTL and LTR handling is built into our engineering process from day one, not bolted on afterward.",
    },
    {
      question: isAr ? "هل يمكنكم تولي قاعدة كود موجودة؟" : "Can you take over an existing codebase?",
      answer: isAr
        ? "بالتأكيد. نقوم بانتظام بمراجعة وتثبيت وتوسيع الأنظمة القائمة — بما في ذلك المشاريع الموروثة من وكالات أخرى أو فرق داخلية."
        : "Absolutely. We regularly audit, stabilize, and extend existing systems — including projects inherited from other agencies or in-house teams.",
    },
    {
      question: isAr ? "ماذا يحدث بعد الإطلاق؟" : "What happens after launch?",
      answer: isAr
        ? "تشمل كل مشاركة خطة دعم وصيانة. نراقب وننشر التحديثات ونساعدك في تخطيط المرحلة التالية من النمو بدلاً من الاختفاء بعد التسليم."
        : "Every engagement includes a support and maintenance plan. We monitor, patch, and help you plan the next phase of growth rather than disappearing after handoff.",
    },
    {
      question: isAr ? "كيف تسعّرون المشاريع؟" : "How do you price projects?",
      answer: isAr
        ? "المشاريع ذات النطاق الثابت تُسعّر بعد مرحلة الاكتشاف؛ أما العمل المستمر على المنتج فعادة ما يكون بنظام فريق مخصص شهري. سنوصي بالنموذج الأنسب لأهدافك."
        : "Fixed-scope projects are quoted after Discovery; ongoing product work is typically a dedicated-team monthly engagement. We'll recommend whichever model fits your goals.",
    },
  ];
}
