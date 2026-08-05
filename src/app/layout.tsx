import type { Metadata } from "next";
import { Inter, Cairo } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { PreloaderMount } from "@/components/layout/preloader-mount";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  display: "swap",
});

const siteUrl = "https://mateenex.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mateenex — Solid Software, Built to Last",
    template: "%s | Mateenex",
  },
  description:
    "Mateenex is a Dubai-based software development agency building enterprise software, SaaS platforms, CRM, ERP, marketplaces, and real estate platforms across the UAE, Saudi Arabia, and the GCC.",
  keywords: [
    "software development agency Dubai",
    "enterprise software UAE",
    "SaaS development GCC",
    "CRM ERP development",
    "marketplace development",
    "real estate platform development",
  ],
  openGraph: {
    title: "Mateenex — Solid Software, Built to Last",
    description:
      "We design and engineer scalable digital platforms for real estate, marketplaces, enterprises, and startups across the Middle East and beyond.",
    url: siteUrl,
    siteName: "Mateenex",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mateenex — Solid Software, Built to Last",
    description:
      "We design and engineer scalable digital platforms for real estate, marketplaces, enterprises, and startups across the Middle East and beyond.",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Mateenex",
  url: siteUrl,
  description:
    "Software development agency based in Dubai, UAE, building enterprise software, SaaS platforms, and digital solutions across the GCC.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${cairo.variable} h-full antialiased`}>
      <body className="min-h-full bg-light font-sans text-dark">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <PreloaderMount />
        <SmoothScrollProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
