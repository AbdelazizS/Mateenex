import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import "../globals.css";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { MotionConfigProvider } from "@/components/providers/motion-config-provider";
import { RouteTransition } from "@/components/providers/route-transition";
import { Navigation } from "@/components/navigation/Navigation";
import { Footer } from "@/components/layout/footer";
import { Preloader } from "@/components/layout/preloader";
import { locales, isLocale, siteUrl, buildAlternates } from "@/lib/i18n-config";
import { getMessages } from "@/messages";

// Self-hosted (not next/font/google): the Google-CDN fetch that font makes
// at compile time is what was intermittently failing Turbopack dev builds
// with "Module not found ...internal/font/google/font" — production builds
// were never actually broken, but self-hosting removes the network
// dependency entirely instead of just hoping the retry succeeds.
const inter = localFont({
  src: "../../fonts/Inter-Variable.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const cairo = localFont({
  src: [
    { path: "../../fonts/Cairo-Variable-Arabic.woff2", weight: "200 1000" },
    { path: "../../fonts/Cairo-Variable-Latin.woff2", weight: "200 1000" },
  ],
  variable: "--font-cairo",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#0f2a47",
  colorScheme: "light",
};

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const isAr = lang === "ar";

  const title = isAr ? "متينكس — برمجيات متينة، مبنية لتدوم" : "Mateenex — Solid Software, Built to Last";
  const description = isAr
    ? "متينكس شركة هندسة برمجيات مقرها دبي، تبني برمجيات المؤسسات ومنصات SaaS وأنظمة CRM وERP وأسواقًا رقمية ومنصات عقارية لشركات في الإمارات والسعودية ودول الخليج."
    : "Mateenex is a Dubai-based software development agency building enterprise software, SaaS platforms, CRM, ERP, marketplaces, and real estate platforms across the UAE, Saudi Arabia, and the wider Gulf region.";
  const ogDescription = isAr
    ? "نصمم ونهندس منصات رقمية قابلة للتوسع للعقارات والأسواق الرقمية والمؤسسات والشركات الناشئة في الشرق الأوسط وحول العالم."
    : "We design and engineer scalable digital platforms for real estate, marketplaces, enterprises, and startups across the Middle East and beyond.";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: `%s | ${isAr ? "متينكس" : "Mateenex"}`,
    },
    description,
    keywords: isAr
      ? ["شركة برمجيات دبي", "برمجيات المؤسسات الإمارات", "تطوير SaaS الخليج", "تطوير CRM ERP", "تطوير منصات الأسواق"]
      : [
          "software development agency Dubai",
          "enterprise software UAE",
          "SaaS development GCC",
          "CRM ERP development",
          "marketplace development",
          "real estate platform development",
        ],
    alternates: buildAlternates(lang, "/"),
    openGraph: {
      title,
      description: ogDescription,
      url: `${siteUrl}/${lang}`,
      siteName: isAr ? "متينكس" : "Mateenex",
      locale: isAr ? "ar_AE" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: ogDescription,
    },
    robots: { index: true, follow: true },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const isAr = lang === "ar";
  const messages = await getMessages(lang);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: isAr ? "متينكس" : "Mateenex",
    url: siteUrl,
    description: isAr
      ? "شركة تطوير برمجيات مقرها دبي، الإمارات، تبني برمجيات المؤسسات ومنصات SaaS وحلولاً رقمية في منطقة الخليج."
      : "Software development agency based in Dubai, UAE, building enterprise software, SaaS platforms, and digital solutions across the Gulf region.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dubai",
      addressCountry: "AE",
    },
  };

  return (
    <html
      lang={lang}
      dir={isAr ? "rtl" : "ltr"}
      className={`${inter.variable} ${cairo.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-light font-sans text-dark">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Preloader lang={lang} />
        <MotionConfigProvider>
          <SmoothScrollProvider>
            <Navigation lang={lang} t={messages} />
            <main>
              <RouteTransition>{children}</RouteTransition>
            </main>
            <Footer lang={lang} t={messages} />
          </SmoothScrollProvider>
        </MotionConfigProvider>
      </body>
    </html>
  );
}
