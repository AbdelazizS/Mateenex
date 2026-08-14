// English source of truth — src/messages/ar.ts must mirror this shape
// exactly (enforced via `satisfies typeof en` where it's loaded). Keep
// namespaces aligned with the site's page/section structure so a string's
// location here matches where it's used.
const en = {
  common: {
    startProject: "Start a Project",
    getInTouch: "Get in Touch",
    contactUs: "Contact Us",
    talkToUs: "Talk to Us",
    bookDiscoveryCall: "Book a Discovery Call",
    learnMore: "Learn more",
    viewCaseStudy: "View case study",
    viewAllCaseStudies: "View all case studies",
    backToHome: "Back to Home",
    industry: "Industry",
    capabilities: "Capabilities",
    dubaiUae: "Dubai, UAE",
  },
  nav: {
    caseStudies: "Case Studies",
    about: "About",
    contact: "Contact",
    solutions: "Solutions",
    industries: "Industries",
    openMenu: "Open menu",
  },
  footer: {
    tagline:
      "Software engineering company building digital products, business platforms, AI automation, and scalable software for businesses worldwide.",
    services: "Services",
    solutions: "Solutions",
    company: "Company",
    stayUpdated: "Stay Updated",
    stayUpdatedBody: "Get the latest on tech, products, and growth.",
    aboutUs: "About Us",
    careers: "Careers",
    allRightsReserved: "All rights reserved.",
    privacyPolicy: "Privacy Policy",
    termsOfService: "Terms of Service",
  },
  home: {
    hero: {
      lineOne: "Solid software,",
      lineTwo: "built to last.",
      subhead:
        "Mateenex engineers enterprise software, AI-powered platforms, real estate systems, marketplaces, and business applications that scale with your growth.",
      viewCaseStudies: "View Case Studies",
    },
    services: {
      badge: "What We Do",
      heading: "We engineer the systems your business runs on.",
      body: "We combine deep technical expertise with industry knowledge to build software that solves real business problems and drives growth.",
      exploreAll: "Explore all services",
      ctaHeading: "Have a complex problem to solve?",
      ctaBody: "Let's discuss what you're building.",
      startProject: "Start a project",
    },
    products: {
      badge: "Selected Work",
      heading: "Digital products we are proud of.",
      body: "We design and engineer digital products that solve complex business problems — from real estate platforms and marketplaces to enterprise systems.",
    },
    whyMateenex: {
      badge: "Why Mateenex",
      heading: "More than code. We build partnerships.",
    },
    process: {
      badge: "Our Process",
      heading: "A proven process for successful projects",
    },
    techStack: {
      badge: "Technology Stack",
    },
    testimonials: {
      badge: "Testimonials",
      heading: "Loved by clients, trusted for results",
      previous: "Previous testimonial",
      next: "Next testimonial",
    },
    faq: {
      badge: "FAQ",
      heading: "Frequently asked questions",
    },
    cta: {
      heading: "Ready to build something solid?",
      body: "Whether you're launching a startup or modernizing enterprise software, we'll help you design, build, and scale with confidence.",
    },
  },
};

export default en;
