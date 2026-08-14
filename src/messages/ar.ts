import type en from "./en";

// Arabic content — structure must mirror en.ts exactly (enforced by the
// `satisfies typeof en` check in messages/index.ts).
const ar = {
  common: {
    startProject: "ابدأ مشروعك",
    getInTouch: "تواصل معنا",
    contactUs: "تواصل معنا",
    talkToUs: "تحدث معنا",
    bookDiscoveryCall: "احجز مكالمة استكشافية",
    learnMore: "اعرف المزيد",
    viewCaseStudy: "عرض المشروع",
    viewAllCaseStudies: "عرض جميع أعمالنا",
    backToHome: "العودة إلى الرئيسية",
    industry: "الصناعة",
    capabilities: "القدرات",
    dubaiUae: "دبي، الإمارات",
  },
  nav: {
    caseStudies: "أعمالنا",
    about: "من نحن",
    contact: "تواصل معنا",
    solutions: "الحلول",
    industries: "القطاعات",
    openMenu: "فتح القائمة",
  },
  footer: {
    tagline:
      "شركة هندسة برمجيات تبني منتجات رقمية ومنصات أعمال وأتمتة بالذكاء الاصطناعي وبرمجيات قابلة للتوسع للشركات حول العالم.",
    services: "الخدمات",
    solutions: "الحلول",
    company: "الشركة",
    stayUpdated: "ابقَ على اطلاع",
    stayUpdatedBody: "احصل على آخر مستجدات التقنية والمنتجات والنمو.",
    aboutUs: "من نحن",
    careers: "الوظائف",
    allRightsReserved: "جميع الحقوق محفوظة.",
    privacyPolicy: "سياسة الخصوصية",
    termsOfService: "شروط الخدمة",
  },
  home: {
    hero: {
      lineOne: "برمجيات متينة،",
      lineTwo: "مبنية لتدوم.",
      subhead:
        "تهندس متينكس برمجيات المؤسسات، ومنصات مدعومة بالذكاء الاصطناعي، وأنظمة عقارية، وأسواقًا رقمية، وتطبيقات أعمال تتوسع مع نموك.",
      viewCaseStudies: "عرض أعمالنا",
    },
    services: {
      badge: "ماذا نقدّم",
      heading: "نهندس الأنظمة التي تشغّل أعمالك.",
      body: "نجمع بين الخبرة التقنية العميقة ومعرفتنا بمختلف القطاعات لبناء برمجيات تحل مشكلات أعمال حقيقية وتدفع النمو.",
      exploreAll: "استكشف جميع الخدمات",
      ctaHeading: "لديك مشكلة معقدة تحتاج حلاً؟",
      ctaBody: "لنتحدث عمّا تبنيه.",
      startProject: "ابدأ مشروعك",
    },
    products: {
      badge: "أعمال مختارة",
      heading: "منتجات رقمية نفتخر بها.",
      body: "نصمم ونهندس منتجات رقمية تحل مشكلات أعمال معقدة — من منصات العقارات والأسواق الرقمية إلى أنظمة المؤسسات.",
    },
    whyMateenex: {
      badge: "لماذا متينكس",
      heading: "أكثر من مجرد كود. نبني شراكات.",
    },
    process: {
      badge: "منهجية عملنا",
      heading: "منهجية مثبتة لمشاريع ناجحة",
    },
    techStack: {
      badge: "المنظومة التقنية",
    },
    testimonials: {
      badge: "آراء العملاء",
      heading: "موثوق من عملائنا، ونتائج نفتخر بها",
      previous: "الرأي السابق",
      next: "الرأي التالي",
    },
    faq: {
      badge: "الأسئلة الشائعة",
      heading: "الأسئلة المتكررة",
    },
    cta: {
      heading: "جاهز لبناء شيء متين؟",
      body: "سواء كنت تطلق شركة ناشئة أو تحدّث برمجيات مؤسستك، سنساعدك على التصميم والبناء والتوسع بثقة.",
    },
  },
} satisfies typeof en;

export default ar;
