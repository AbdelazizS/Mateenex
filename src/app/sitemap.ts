import type { MetadataRoute } from "next";
import { caseStudySlugs } from "@/data/case-studies";
import { locales } from "@/lib/i18n-config";

const siteUrl = "https://mateenex.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: MetadataRoute.Sitemap = [];

  for (const lang of locales) {
    const base = `${siteUrl}/${lang}`;
    routes.push(
      { url: base, changeFrequency: "monthly", priority: 1 },
      { url: `${base}/about`, changeFrequency: "monthly", priority: 0.8 },
      { url: `${base}/services`, changeFrequency: "monthly", priority: 0.8 },
      { url: `${base}/case-studies`, changeFrequency: "weekly", priority: 0.8 },
      { url: `${base}/contact`, changeFrequency: "yearly", priority: 0.6 },
      { url: `${base}/privacy`, changeFrequency: "yearly", priority: 0.2 },
      { url: `${base}/terms`, changeFrequency: "yearly", priority: 0.2 }
    );
    for (const slug of caseStudySlugs) {
      routes.push({ url: `${base}/case-studies/${slug}`, changeFrequency: "monthly", priority: 0.7 });
    }
  }

  return routes;
}
