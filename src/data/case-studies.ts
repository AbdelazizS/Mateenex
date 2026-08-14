import type { CaseStudy } from "@/types";
import type { Locale } from "@/lib/i18n-config";

// Every project here is a real, completed project — screenshots live in
// /public/projects. Titles are deliberately descriptive/category-style
// (e.g. "Real Estate CRM") rather than the client's own brand name, and
// copy sticks to what's actually verifiable from the product itself: no
// invented metrics, client names, team size, or technology claims. See
// challenge/solution/outcome — only set where we have real specifics.
// Slugs and images stay identical across locales; only copy is translated.
export function getCaseStudies(lang: Locale): CaseStudy[] {
  const isAr = lang === "ar";

  const caseStudies: CaseStudy[] = [
    {
      slug: "real-estate-crm",
      index: "01",
      featured: false,
      title: isAr ? "نظام إدارة عقارات" : "Real Estate CRM",
      tagline: isAr ? "اعثر على عقارك المثالي" : "Find your perfect property",
      description: isAr
        ? "حل متكامل لإدارة الممتلكات للوكلاء والمالكين والمستأجرين — القوائم والعملاء المحتملون وتتبع عقود الإيجار في مكان واحد."
        : "Complete property management solution for agents, owners, and tenants — listings, leads, and lease tracking in one place.",
      overview: isAr
        ? "منصة عقارية مبنية للوكلاء والمالكين والمستأجرين لإدارة القوائم والعملاء المحتملين وعقود الإيجار دون التنقل بين جداول البيانات والأدوات المتفرقة."
        : "A property platform built for agents, owners, and tenants to manage listings, leads, and leases without switching between spreadsheets and disconnected tools.",
      industry: isAr ? "العقارات" : "Real Estate",
      projectType: isAr ? "منصة أعمال" : "Business Platform",
      services: isAr ? ["تصميم المنتج", "هندسة الواجهة الأمامية", "هندسة الخلفية"] : ["Product Design", "Frontend Engineering", "Backend Engineering"],
      capabilities: isAr
        ? ["إدارة العملاء", "إدارة الممتلكات", "القوائم", "الحجز", "الخرائط والموقع الجغرافي"]
        : ["CRM", "Property Management", "Listings", "Booking", "Maps & Geolocation"],
      image: "/projects/real-estate-crm.jpg",
      challenge: isAr
        ? "كانت فرق العقارات تدير القوائم وعملاء العملاء المحتملين وأوراق عقود الإيجار عبر جداول بيانات منفصلة ومحادثات متفرقة، ما جعل من الصعب تتبع العقار من أول استفسار حتى توقيع العقد."
        : "Property teams were managing listings, client leads, and lease paperwork across separate spreadsheets and messaging threads, making it difficult to track a property from first inquiry through to a signed lease.",
      solution: isAr
        ? "بنينا منصة موحدة يقوم فيها الوكلاء بإدراج العقارات وإدارة عملاء الشراء والإيجار عبر مسار عمل منظم وتتبع عقود الإيجار — مع بحث واكتشاف قائم على الخريطة للمشترين والمستأجرين المحتملين في الواجهة العامة."
        : "We built a unified platform where agents list properties, manage buyer and tenant leads through a structured pipeline, and track leases — with search and map-based discovery for prospective buyers and tenants on the public side.",
      outcome: isAr
        ? "يعمل الوكلاء وملاك العقارات الآن من نظام واحد للقوائم والعملاء المحتملين وتتبع عقود الإيجار، بدلاً من سير العمل اليدوي المتفرق الذي اعتمدت عليه الأعمال سابقًا."
        : "Agents and property owners now work from a single system for listings, leads, and lease tracking, replacing the manual, disconnected workflow the business relied on before.",
    },
    {
      slug: "marketplace-platform",
      index: "02",
      featured: false,
      title: isAr ? "منصة سوق رقمي" : "Marketplace Platform",
      tagline: isAr ? "كل ما تحتاجه، في مكان واحد" : "Everything you need, all in one place",
      description: isAr
        ? "سوق رقمي متعدد البائعين مع تسجيل البائعين وبحث متقدم ومدفوعات وتحليلات فورية."
        : "Multi-vendor marketplace with vendor onboarding, advanced search, payments, and real-time analytics.",
      overview: isAr
        ? "سوق رقمي ثنائي اللغة للعمل الحر يربط المحترفين المستقلين بالعملاء — مبني بدعم كامل لواجهة عربية من اليمين لليسار منذ الأساس."
        : "A bilingual freelance marketplace connecting independent professionals with clients — built with full Arabic RTL support from the ground up.",
      industry: isAr ? "الأسواق الرقمية" : "Marketplace",
      projectType: isAr ? "سوق رقمي" : "Marketplace",
      services: isAr ? ["تصميم المنتج", "هندسة متكاملة"] : ["Product Design", "Full-Stack Engineering"],
      capabilities: isAr
        ? ["متعدد البائعين", "المدفوعات", "الطلبات", "البحث والاكتشاف", "ثنائي اللغة (عربي/إنجليزي)"]
        : ["Multi-vendor", "Payments", "Orders", "Search & Discovery", "Bilingual (Arabic/English)"],
      image: "/projects/marketplace-platform.jpg",
      challenge: isAr
        ? "افتقر المستقلون في المنطقة إلى سوق رقمي مخصص مبني حول بحث وتواصل عربي أولاً — معظم الخيارات القائمة كانت باللغة الإنجليزية فقط أو غير مصممة لتوقعات السوق المحلي."
        : "Independent freelancers in the region lacked a dedicated marketplace built around Arabic-first search and communication — most existing options were English-only or not designed for local expectations.",
      solution: isAr
        ? "هندسنا سوقًا رقميًا متعدد البائعين مع اكتشاف قائم على الفئات وملفات تعريف للمستقلين ومسار طلب منظم — مبني أصلاً باللغة العربية مع تخطيط RTL صحيح بدلاً من ترجمته لاحقًا."
        : "We engineered a multi-vendor marketplace with category-based discovery, freelancer profiles, and a structured request flow — built natively in Arabic with proper RTL layout rather than translated after the fact.",
      outcome: isAr
        ? "توفر المنصة للمستقلين والعملاء مساحة مخصصة للتواصل حسب الفئة والمهارة، في تجربة عربية أصيلة بالكامل من اليمين لليسار."
        : "The platform gives freelancers and clients a dedicated space to connect by category and skill, in a fully Arabic, RTL-native experience.",
    },
    {
      slug: "enterprise-erp",
      index: "03",
      featured: false,
      title: isAr ? "نظام تخطيط موارد المؤسسة" : "Enterprise ERP",
      tagline: isAr ? "أدر عملياتك بثقة" : "Run your operations with confidence",
      description: isAr
        ? "نظام ERP حديث لإدارة العمليات والمالية والموارد البشرية والمخزون من لوحة تحكم موحدة."
        : "Modern ERP system to manage operations, finance, HR, and inventory from a single unified dashboard.",
      overview: isAr
        ? "لوحة تحكم تشغيلية داخلية تمنح شركة تجزئة متنامية نظامًا واحدًا لإدارة الفئات والمنتجات والطلبات والمستخدمين والتوصيل."
        : "An internal operations dashboard giving a growing retail business one system to manage categories, products, orders, users, and delivery.",
      industry: isAr ? "عمليات المؤسسات" : "Enterprise Operations",
      projectType: isAr ? "منصة أعمال" : "Business Platform",
      services: isAr ? ["تصميم المنتج", "هندسة الخلفية", "أنظمة الإدارة"] : ["Product Design", "Backend Engineering", "Admin Systems"],
      capabilities: isAr
        ? ["المخزون", "إدارة الطلبات", "إدارة المستخدمين والأدوار", "التقارير"]
        : ["Inventory", "Order Management", "User & Role Management", "Reporting"],
      image: "/projects/enterprise-erp.jpg",
      challenge: isAr
        ? "مع نمو الأعمال، توزعت بيانات العمليات — المنتجات والطلبات وسجلات العملاء وحالة التوصيل — عبر أدوات متفرقة، ما جعل الإدارة اليومية أبطأ مما ينبغي."
        : "As the business grew, operations data — products, orders, customer records, delivery status — was spread across disconnected tools, making day-to-day management slower than it needed to be.",
      solution: isAr
        ? "بنينا لوحة تحكم إدارية مركزية تغطي الفئات والمنتجات والطلبات والمستخدمين والتوصيل، مع صلاحيات وصول قائمة على الأدوار بحيث ترى كل فرقة ما يخصها فقط."
        : "We built a centralized admin dashboard covering categories, products, orders, users, and delivery, with role-based access so different teams see only what's relevant to them.",
      outcome: isAr
        ? "تعيش بيانات العمليات والمنتجات والطلبات الآن في نظام داخلي واحد بدلاً من توزعها بين أدوات متفرقة، ما يمنح الفريق مكانًا واحدًا لإدارة الأعمال اليومية."
        : "Operations, product, and order data now live in one internal system instead of being split across tools, giving the team a single place to run the day-to-day business.",
    },
    {
      slug: "cleaning-services",
      index: "04",
      featured: false,
      title: isAr ? "منصة خدمات تنظيف" : "Cleaning Services Platform",
      tagline: isAr ? "تنظيف احترافي، بحجز إلكتروني" : "Professional cleaning, booked online",
      description: isAr
        ? "منصة حجز خدمات لشركة تنظيف احترافية، تتيح للعملاء حجز تنظيف المنازل والشركات عبر الإنترنت."
        : "A service booking platform for a professional cleaning company, letting customers book home and business cleaning online.",
      overview: isAr
        ? "موقع تسويقي وحجز لشركة تنظيف احترافية، مبني لتحويل الزوار إلى مواعيد محجوزة."
        : "A marketing and booking site for a professional cleaning company, built to turn visitors into booked appointments.",
      industry: isAr ? "الخدمات المنزلية والتجارية" : "Home & Business Services",
      projectType: isAr ? "منصة حجز" : "Booking Platform",
      services: isAr ? ["تصميم المنتج", "هندسة الواجهة الأمامية"] : ["Product Design", "Frontend Engineering"],
      capabilities: isAr ? ["الحجز الإلكتروني", "دليل الخدمات", "التواصل مع العملاء"] : ["Online Booking", "Service Catalog", "Customer Contact"],
      image: "/projects/cleaning-services.jpeg",
    },
    {
      slug: "financial-services",
      index: "05",
      featured: true,
      title: isAr ? "منصة تحويلات مالية" : "Financial Transfer Platform",
      tagline: isAr ? "تحويلات مالية سريعة وآمنة" : "Fast, secure money transfers",
      description: isAr
        ? "منصة حوالات لإرسال الأموال دوليًا، مبنية للسرعة والأمان وسهولة الاستخدام."
        : "A remittance platform for sending money internationally, built for speed, security, and ease of use.",
      overview: isAr
        ? "موقع تسويقي وتسجيل لخدمة تحويل أموال دولية، يعرض خيارات التحويل بواجهة واضحة وثنائية اللغة."
        : "A marketing and onboarding site for an international money transfer service, presenting transfer options in a clear, bilingual interface.",
      industry: isAr ? "الخدمات المالية" : "Financial Services",
      projectType: isAr ? "منصة مالية" : "Financial Platform",
      services: isAr ? ["تصميم المنتج", "هندسة الواجهة الأمامية"] : ["Product Design", "Frontend Engineering"],
      capabilities: isAr
        ? ["تحويلات دولية", "ثنائي اللغة (عربي/إنجليزي)", "مدفوعات آمنة"]
        : ["International Transfers", "Bilingual (Arabic/English)", "Secure Payments"],
      image: "/projects/financial-services.jpg",
    },
    {
      slug: "travel-agency",
      index: "06",
      featured: true,
      title: isAr ? "منصة حجوزات سفر" : "Travel Booking Platform",
      tagline: isAr ? "تجارب سفر بسيطة وسهلة" : "Travel experiences, made simple",
      description: isAr
        ? "موقع حجوزات سفر يقدم باقات منسقة، بواجهة حديثة وثنائية اللغة."
        : "A travel booking site offering curated packages, presented in a modern, bilingual interface.",
      overview: isAr
        ? "موقع سفر يركز على الحجز حول باقات منسقة، مصمم لتحويل الزوار إلى حجوزات مؤكدة."
        : "A booking-first travel site built around curated packages, designed to convert visitors into confirmed reservations.",
      industry: isAr ? "السفر والضيافة" : "Travel & Hospitality",
      projectType: isAr ? "منصة حجز" : "Booking Platform",
      services: isAr ? ["تصميم المنتج", "هندسة الواجهة الأمامية"] : ["Product Design", "Frontend Engineering"],
      capabilities: isAr
        ? ["تصفح الباقات", "الحجز الإلكتروني", "ثنائي اللغة (عربي/إنجليزي)"]
        : ["Package Browsing", "Online Booking", "Bilingual (Arabic/English)"],
      image: "/projects/travel-agency.jpg",
    },
    {
      slug: "quran-learning-center",
      index: "07",
      featured: true,
      title: isAr ? "مركز تحفيظ القرآن" : "Quran Learning Center",
      tagline: isAr ? "تحفيظ منظم، بمتناول الجميع" : "Structured memorization, made accessible",
      description: isAr
        ? "منصة لمركز تحفيظ قرآن، تعرض منهجًا متعدد المستويات ومنظمًا مع تسجيل الأعضاء."
        : "A platform for a Quran memorization center, presenting a structured multi-level curriculum with member registration.",
      overview: isAr
        ? "منصة منظمة تعرض منهج مركز تحفيظ القرآن متعدد المستويات، مع تسجيل للطلاب والموظفين."
        : "A structured platform presenting a Quran memorization center's multi-level curriculum, with registration for students and staff.",
      industry: isAr ? "التعليم" : "Education",
      projectType: isAr ? "منصة تعليمية" : "Education Platform",
      services: isAr ? ["تصميم المنتج", "هندسة الواجهة الأمامية"] : ["Product Design", "Frontend Engineering"],
      capabilities: isAr
        ? ["إدارة المناهج", "تسجيل الأعضاء", "ثنائي اللغة (عربي/إنجليزي)"]
        : ["Curriculum Management", "Member Registration", "Bilingual (Arabic/English)"],
      image: "/projects/quran-learning-center.jpg",
    },
  ];

  return caseStudies;
}

export function getFeaturedCaseStudies(lang: Locale) {
  return getCaseStudies(lang).filter((c) => c.featured);
}

export function getCaseStudy(lang: Locale, slug: string) {
  return getCaseStudies(lang).find((c) => c.slug === slug);
}

export function getAdjacentCaseStudies(lang: Locale, slug: string) {
  const caseStudies = getCaseStudies(lang);
  const i = caseStudies.findIndex((c) => c.slug === slug);
  if (i === -1) return { previous: null, next: null };
  const previous = caseStudies[(i - 1 + caseStudies.length) % caseStudies.length];
  const next = caseStudies[(i + 1) % caseStudies.length];
  return { previous, next };
}

// Slugs are locale-independent — useful for generateStaticParams.
export const caseStudySlugs = [
  "real-estate-crm",
  "marketplace-platform",
  "enterprise-erp",
  "cleaning-services",
  "financial-services",
  "travel-agency",
  "quran-learning-center",
] as const;
