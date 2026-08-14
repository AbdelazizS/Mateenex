import type { Testimonial } from "@/types";
import type { Locale } from "@/lib/i18n-config";

// Illustrative placeholder quotes — attributed to the project we built, not
// to invented individuals, since no real client quotes have been collected
// yet. Swap for real client testimonials when available.
export function getTestimonials(lang: Locale): Testimonial[] {
  const isAr = lang === "ar";
  return [
    {
      quote: isAr
        ? "قدّمت متينكس منصة جمعت قوائمنا وعملاءنا المحتملين وعقود الإيجار في مكان واحد. كان الفريق محترفًا، وتواصله واضح، واهتم فعليًا بالتفاصيل."
        : "Mateenex delivered a platform that brought our listings, leads, and leases into one place. The team was professional, communicative, and genuinely cared about getting the details right.",
      name: isAr ? "نظام إدارة عقارات" : "Real Estate CRM",
      role: isAr ? "عميل" : "Client",
      rating: 5,
    },
    {
      quote: isAr
        ? "من الاكتشاف وحتى الإطلاق، شعرنا أن الفريق امتداد لفريقنا. المنصة التي بنوها منحت مستخدمينا تجربة عربية أصيلة كانوا يريدونها فعلاً."
        : "From discovery to launch, the team felt like an extension of ours. The marketplace they built gave our users a proper Arabic-first experience they actually wanted.",
      name: isAr ? "منصة سوق رقمي" : "Marketplace Platform",
      role: isAr ? "عميل" : "Client",
      rating: 5,
    },
    {
      quote: isAr
        ? "ما لفت انتباهنا هو انضباطهم الهندسي — بنية واضحة، توثيق حقيقي، ونظام يستطيع فريقنا صيانته وتوسيعه فعليًا."
        : "What stood out was their engineering discipline — clean architecture, real documentation, and a system our own team can actually maintain and scale.",
      name: isAr ? "نظام تخطيط موارد المؤسسة" : "Enterprise ERP",
      role: isAr ? "عميل" : "Client",
      rating: 5,
    },
  ];
}
