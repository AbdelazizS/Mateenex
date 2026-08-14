import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { lang } from "next/root-params";
import { Button } from "@/components/ui/button";
import { isLocale, withLocale, defaultLocale, type Locale } from "@/lib/i18n-config";

// `params` isn't reliably delivered to not-found.tsx in every trigger path
// (explicit notFound() vs. an unmatched sub-path) — next/root-params reads
// the [lang] segment directly regardless of how rendering got here.
export default async function NotFound() {
  const rawLang = await lang();
  const currentLang: Locale = rawLang && isLocale(rawLang) ? rawLang : defaultLocale;
  const isAr = currentLang === "ar";

  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden bg-primary-dark text-white noise-overlay">
      <div className="mesh-gradient-dark absolute inset-0" />
      <div className="container-px relative mx-auto max-w-3xl py-32 text-center">
        <span className="text-sm font-semibold uppercase tracking-wider text-secondary-light">
          404
        </span>
        <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-balance sm:text-5xl">
          {isAr ? "الصفحة غير موجودة" : "This page doesn't exist"}
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-white/55">
          {isAr
            ? "الصفحة التي تبحث عنها غير موجودة أو تم نقلها."
            : "The page you're looking for isn't here, or it may have moved."}
        </p>
        <div className="mt-8 flex justify-center">
          <Button asChild variant="gold" size="lg">
            <Link href={withLocale(currentLang, "/")}>
              {isAr ? "العودة إلى الرئيسية" : "Back to Home"}
              <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
