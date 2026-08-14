import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Languages, LayoutTemplate } from "lucide-react";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CountUpOnView } from "@/components/motion/count-up";
import { getWhyMateenex } from "@/data/why-mateenex";
import { getStats } from "@/data/stats";
import {
  getWhatWeBuild,
  getHowWeWork,
  getEngineeringCapabilities,
  getWhyMateenexDetailed,
  getEngineeringPrinciples,
} from "@/data/about";
import { isLocale, withLocale, buildAlternates } from "@/lib/i18n-config";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  const isAr = lang === "ar";
  return {
    title: isAr ? "من نحن" : "About Us",
    description: isAr
      ? "متينكس شركة هندسة برمجيات تصمم وتبني منتجات رقمية ومنصات أعمال وأنظمة ذكية للشركات الطموحة في الإمارات والسعودية ودول الخليج."
      : "Mateenex is a software engineering company that designs and builds digital products, business platforms, and intelligent systems for ambitious companies across the UAE, Saudi Arabia, and the Gulf.",
    alternates: buildAlternates(lang, "/about"),
  };
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const isAr = lang === "ar";

  const whatWeBuild = getWhatWeBuild(lang);
  const stats = getStats(lang);
  const howWeWork = getHowWeWork(lang);
  const engineeringCapabilities = getEngineeringCapabilities(lang);
  const whyMateenexDetailed = getWhyMateenexDetailed(lang);
  const engineeringPrinciples = getEngineeringPrinciples(lang);
  const whyMateenex = getWhyMateenex(lang);

  const coreValues = isAr
    ? ["أساسيات هندسية قوية", "فضول", "روح المسؤولية", "تواصل واضح", "تفكير المنتج", "تعلّم مستمر"]
    : ["Strong engineering fundamentals", "Curiosity", "Ownership", "Clear communication", "Product thinking", "Continuous learning"];

  return (
    <>
      <PageHeader
        eyebrow={isAr ? "عن متينكس" : "About Mateenex"}
        title={isAr ? "نبني برمجيات تكبر مع أعمالك." : "We build software that grows with your business."}
        description={
          isAr
            ? "متينكس شركة هندسة برمجيات مقرها دبي، نبني منصات أعمال وتطبيقات جوال وأنظمة مدعومة بالذكاء الاصطناعي لشركات في الإمارات والسعودية ودول الخليج. نحوّل عملياتك المعقدة إلى برمجيات يستخدمها فريقك فعلاً، لا برمجيات يضطر إلى تحمّلها."
            : "Mateenex is a software engineering company based in Dubai. We build business platforms, mobile apps, and AI-powered systems for companies across the UAE, Saudi Arabia, and the Gulf — turning complex operations into software your team actually wants to use, not software they're stuck with."
        }
      >
        <div className="mt-9 flex flex-wrap gap-4">
          <Button asChild size="lg" variant="gold">
            <Link href={withLocale(lang, "/contact")}>
              {isAr ? "ابدأ مشروعك" : "Start a Project"} <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href={withLocale(lang, "/case-studies")}>{isAr ? "استكشف أعمالنا" : "Explore Our Work"}</Link>
          </Button>
        </div>
      </PageHeader>

      {/* What We Build */}
      <section className="section-py bg-light">
        <div className="container-px mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,0.85fr)_1fr] lg:gap-20">
            <Reveal>
              <Badge variant="light">{isAr ? "ماذا نبني" : "What We Build"}</Badge>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-primary text-balance sm:text-4xl">
                {isAr ? "نبني برمجيات حول مشكلات أعمال حقيقية." : "We build software around real business problems."}
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-dark/60">
                <p>{isAr ? "عملاء متينكس لا يحتاجون موقعًا إلكترونيًا فحسب، بل نظامًا يدير أعمالهم فعليًا." : "Mateenex works with companies that need more than a website."}</p>
                <p>
                  {isAr
                    ? "نبدأ بفهم كيف تسير أعمالك يوميًا، ثم نحوّل تلك العمليات إلى برمجيات أبسط في الاستخدام والإدارة، وقادرة على التوسع معك."
                    : "Our role is to understand how your business operates, then turn those processes into software that is easier to use, manage, and scale."}
                </p>
              </div>
            </Reveal>

            <StaggerGroup
              className="grid grid-cols-1 gap-3 sm:grid-cols-2"
              stagger={0.05}
            >
              {whatWeBuild.map((item) => (
                <StaggerItem key={item.label}>
                  <div className="flex items-center gap-3 rounded-2xl border border-primary/8 bg-white px-5 py-4 shadow-soft">
                    <item.icon className="h-4.5 w-4.5 shrink-0 text-secondary" />
                    <span className="text-sm font-medium text-primary">{item.label}</span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* Our Story + Stats */}
      <section className="section-py bg-light pt-0">
        <div className="container-px mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-14 border-t border-primary/8 pt-20 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <Badge variant="light">{isAr ? "قصتنا" : "Our Story"}</Badge>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-primary text-balance sm:text-4xl">
                {isAr ? "من تطوير البرمجيات إلى هندسة المنتجات" : "From software development to product engineering"}
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-dark/60">
                <p>
                  {isAr
                    ? "بدأت متينكس من ملاحظة بسيطة: تكبر الشركات أسرع من أدواتها. جداول بيانات متفرقة، برمجيات جامدة، وأنظمة لم تُصمَّم أصلًا على طريقة عملها الحقيقية."
                    : "Mateenex began with a simple observation: businesses often outgrow disconnected tools, rigid software, and systems that were never designed around the way they actually operate."}
                </p>
                <p>
                  {isAr
                    ? "اخترنا نهجًا مختلفًا في بناء البرمجيات. لسنا فريقًا يكتب كودًا فقط، بل نفهم أعمالك أولًا، ثم نصمم المنتج الصحيح، ونهندس النظام، ونبقى معك بعد الإطلاق."
                    : "We started building software differently. Instead of treating development as simply writing code, we focus on understanding the business, designing the right product, engineering the system, and supporting it after launch."}
                </p>
                <p>
                  {isAr
                    ? "اليوم تعمل متينكس في العقارات والأسواق الرقمية وبرمجيات المؤسسات ومنتجات الجوال وأتمتة الذكاء الاصطناعي والحلول السحابية."
                    : "Today, Mateenex works across real estate, marketplaces, enterprise software, mobile products, AI automation, and cloud technology."}
                </p>
                <p>
                  {isAr
                    ? "البرمجيات الجيدة، في نظرنا، لا يكفي أن تبدو جيدة. يجب أن تحل مشكلة حقيقية، وتصمد أمام الاستخدام اليومي، وتترك لأعمالك مساحة لتنمو."
                    : "We believe good software should not only look good. It should solve a real problem, hold up under everyday use, and leave room for the business to grow."}
                </p>
              </div>
            </Reveal>

            <StaggerGroup className="grid grid-cols-2 gap-4" stagger={0.1}>
              {stats.map((stat) => (
                <StaggerItem key={stat.label}>
                  <div className="rounded-3xl border border-primary/8 bg-white p-6 shadow-soft">
                    <div className="text-3xl font-bold text-primary sm:text-4xl">
                      {stat.display ? stat.display : <CountUpOnView end={stat.value} suffix={stat.suffix} />}
                    </div>
                    <p className="mt-1 text-sm font-medium text-dark/70">{stat.label}</p>
                    <p className="mt-0.5 text-xs text-dark/40">{stat.description}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="section-py relative overflow-hidden bg-primary-dark text-white noise-overlay">
        <div className="mesh-gradient-dark absolute inset-0" />
        <div className="container-px relative mx-auto max-w-7xl">
          <Reveal className="max-w-xl">
            <Badge variant="dark">{isAr ? "كيف نعمل" : "How We Work"}</Badge>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-balance sm:text-4xl">
              {isAr ? "من مشكلة أعمال إلى برمجيات جاهزة للإنتاج." : "From business problem to production software."}
            </h2>
          </Reveal>

          <StaggerGroup
            className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5"
            stagger={0.08}
          >
            {howWeWork.map((step) => (
              <StaggerItem key={step.index}>
                <div className="h-full rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                  <span className="text-sm font-semibold text-secondary-light">{step.index}</span>
                  <h3 className="mt-3 text-base font-semibold text-white">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/50">{step.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Engineering Capabilities */}
      <section className="section-py bg-light">
        <div className="container-px mx-auto max-w-7xl">
          <Reveal className="max-w-xl">
            <Badge variant="light">{isAr ? "القدرات الهندسية" : "Engineering Capabilities"}</Badge>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-primary text-balance sm:text-4xl">
              {isAr ? "التقنية التي تقف خلف كل منتج نبنيه." : "The technology behind the products we build."}
            </h2>
          </Reveal>

          <StaggerGroup
            className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            stagger={0.08}
          >
            {engineeringCapabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <StaggerItem key={cap.title}>
                  <div className="h-full rounded-3xl border border-primary/8 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-base font-semibold text-primary">{cap.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-dark/55">{cap.description}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* Why Mateenex */}
      <section className="section-py bg-light pt-0">
        <div className="container-px mx-auto max-w-7xl border-t border-primary/8 pt-20">
          <Reveal className="max-w-xl">
            <Badge variant="light">{isAr ? "لماذا متينكس" : "Why Mateenex"}</Badge>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-primary text-balance sm:text-4xl">
              {isAr ? "قرارات هندسية تراعي مستقبل أعمالك، لا اللحظة الحالية فقط." : "Software decisions with the bigger picture in mind."}
            </h2>
          </Reveal>

          <StaggerGroup className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5" stagger={0.08}>
            {whyMateenexDetailed.map((item) => (
              <StaggerItem key={item.index}>
                <span className="text-sm font-semibold text-secondary">{item.index}</span>
                <h3 className="mt-3 text-base font-semibold text-primary">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-dark/55">{item.description}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Built for the Gulf Region */}
      <section className="section-py relative overflow-hidden bg-primary-dark text-white noise-overlay">
        <div className="mesh-gradient-dark absolute inset-0" />
        <div className="container-px relative mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <Badge variant="dark">{isAr ? "مبنية لمنطقة الخليج" : "Built for the Gulf Region"}</Badge>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-balance sm:text-4xl">
                {isAr ? "برمجيات تعمل بالعربية والإنجليزية، بلا تسويات." : "Software that works across Arabic and English."}
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-white/55">
                <p>
                  {isAr
                    ? "شركات المنطقة تتعامل يوميًا مع أكثر من لغة وسوق وفريق، وعملائها يتوقعون تجربة واحدة سلسة بغضّ النظر عن اللغة."
                    : "The region's businesses operate across languages, teams, markets, and customer expectations."}
                </p>
                <p>
                  {isAr
                    ? "نصمم التجربة ثنائية اللغة من أول يوم، لا نترجمها في اللحظة الأخيرة. من التطبيقات التي يستخدمها عملاؤك إلى الأنظمة الداخلية لفريقك، نبني واجهات تعمل بشكل طبيعي في الاتجاهين — من اليمين ومن اليسار."
                    : "We design bilingual digital experiences from the beginning — not by translating them at the end. From customer-facing applications to internal enterprise systems, we build experiences that work naturally in both directions."}
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary/15 text-secondary-light">
                  <Languages className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-white">{isAr ? "العربية" : "Arabic"}</h3>
                <ul className="mt-3 space-y-2 text-sm text-white/50">
                  <li>{isAr ? "واجهات من اليمين لليسار" : "RTL interfaces"}</li>
                  <li>{isAr ? "محتوى عربي" : "Arabic content"}</li>
                  <li>{isAr ? "توطين كامل" : "Localization"}</li>
                </ul>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary/15 text-secondary-light">
                  <LayoutTemplate className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-white">{isAr ? "الإنجليزية" : "English"}</h3>
                <ul className="mt-3 space-y-2 text-sm text-white/50">
                  <li>{isAr ? "واجهات من اليسار لليمين" : "LTR interfaces"}</li>
                  <li>{isAr ? "تجارب دولية" : "International experiences"}</li>
                  <li>{isAr ? "منتجات جاهزة عالميًا" : "Global-ready products"}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Principles */}
      <section className="section-py bg-light">
        <div className="container-px mx-auto max-w-7xl">
          <Reveal className="text-center">
            <Badge variant="light" className="mx-auto">
              {isAr ? "مبادئ الهندسة" : "Engineering Principles"}
            </Badge>
            <h2 className="mx-auto mt-5 max-w-xl text-3xl font-bold leading-tight tracking-tight text-primary text-balance sm:text-4xl">
              {isAr ? "المبادئ التي تحكم كل قرار هندسي نتخذه" : "What guides how we build"}
            </h2>
          </Reveal>

          <StaggerGroup className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {engineeringPrinciples.map((principle) => (
              <StaggerItem key={principle.index}>
                <div className="h-full rounded-3xl border border-primary/8 bg-white p-6 shadow-soft">
                  <span className="text-sm font-semibold text-secondary">{principle.index}</span>
                  <h3 className="mt-3 text-base font-semibold text-primary">{principle.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-dark/55">{principle.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Values strip kept compact — reuses the homepage's 4-card summary */}
      <section className="bg-light pb-4">
        <div className="container-px mx-auto max-w-7xl">
          <StaggerGroup className="grid grid-cols-1 gap-5 border-t border-primary/8 pt-14 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
            {whyMateenex.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="h-full rounded-3xl border border-primary/8 bg-white p-6 shadow-soft">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-base font-semibold text-primary">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-dark/55">{item.description}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* Careers */}
      <section id="careers" className="section-py bg-light">
        <div className="container-px mx-auto max-w-4xl text-center">
          <Reveal>
            <Badge variant="light" className="mx-auto">
              {isAr ? "الوظائف" : "Careers"}
            </Badge>
            <h2 className="mx-auto mt-5 max-w-xl text-3xl font-bold leading-tight tracking-tight text-primary text-balance sm:text-4xl">
              {isAr ? "ابنِ برمجيات يشعر الناس بأثرها." : "Build software that matters."}
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-dark/55">
              {isAr
                ? "نوسّع فريقًا من المهندسين والمصممين ومفكري المنتجات ومختصي التقنية، ممن يهمهم أن تكون البرمجيات التي يبنونها مفيدة فعلًا لا مجرد أنيقة."
                : "We're growing a team of engineers, designers, product thinkers, and technology specialists who care about building useful software."}
            </p>

            <ul className="mx-auto mt-6 flex max-w-lg flex-wrap justify-center gap-2">
              {coreValues.map((value) => (
                <li
                  key={value}
                  className="rounded-full border border-primary/10 bg-white px-4 py-1.5 text-xs font-medium text-dark/60"
                >
                  {value}
                </li>
              ))}
            </ul>

            <p className="mx-auto mt-8 max-w-md text-sm leading-relaxed text-dark/50">
              {isAr
                ? "لا وظائف شاغرة الآن؟ راسلنا على أي حال وعرّفنا بنفسك وبما بنيته من قبل."
                : "No open positions right now? You can still introduce yourself and share what you've built."}
            </p>
            <Button asChild variant="dark" className="mt-6">
              <Link href={withLocale(lang, "/contact")}>
                {isAr ? "تواصل معنا" : "Get in Touch"} <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Final CTA */}
      <section className="container-px mx-auto max-w-7xl py-16 sm:py-20">
        <Reveal className="relative overflow-hidden rounded-[2.5rem] bg-primary-dark px-8 py-16 text-center text-white noise-overlay sm:px-16">
          <div className="mesh-gradient-dark absolute inset-0" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold leading-tight tracking-tight text-balance sm:text-4xl">
              {isAr ? "هل تفكر في مشروع برمجي؟" : "Have a software project in mind?"}
            </h2>
            <p className="mx-auto mt-4 max-w-md text-base text-white/55">
              {isAr
                ? "لنحوّل متطلبات عملك إلى منتج يعتمد عليه فريقك فعلًا."
                : "Let's turn your business requirements into a product your team can rely on."}
            </p>
            <div className="mt-8 flex justify-center">
              <Button asChild variant="gold" size="lg">
                <Link href={withLocale(lang, "/contact")}>
                  {isAr ? "ابدأ مشروعك" : "Start a Project"} <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                </Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
