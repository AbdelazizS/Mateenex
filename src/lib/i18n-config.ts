export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Prefixes a site-relative path with the given locale (e.g. "/about" -> "/ar/about"). */
export function withLocale(locale: Locale, path: string): string {
  const clean = path === "/" ? "" : path;
  return `/${locale}${clean}`;
}

export const siteUrl = "https://mateenex.com";

/**
 * Builds the `alternates` block for a page's metadata: a canonical pointing
 * at the current locale's URL, plus an hreflang entry per locale (including
 * x-default) pointing at the *same* path — not the homepage — so search
 * engines map /ar/about to /en/about instead of /en.
 */
export function buildAlternates(locale: string, path: string) {
  const current = isLocale(locale) ? locale : defaultLocale;
  const languages = Object.fromEntries(
    locales.map((l) => [l, `${siteUrl}${withLocale(l, path)}`])
  ) as Record<Locale, string>;

  return {
    canonical: `${siteUrl}${withLocale(current, path)}`,
    languages: { ...languages, "x-default": `${siteUrl}${withLocale(defaultLocale, path)}` },
  };
}
