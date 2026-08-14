"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { locales, type Locale } from "@/lib/i18n-config";

interface LanguageSwitcherProps {
  lang: Locale;
  scrolled: boolean;
}

export function LanguageSwitcher({ lang, scrolled }: LanguageSwitcherProps) {
  const pathname = usePathname();
  // Swap the leading /en or /ar segment, keep the rest of the path intact.
  const rest = pathname.replace(/^\/(en|ar)/, "") || "/";

  return (
    <div
      className={cn(
        "flex items-center gap-0.5 rounded-full border px-1 py-1 text-xs font-medium transition-colors duration-200",
        scrolled ? "border-primary/10" : "border-white/20"
      )}
    >
      {locales.map((locale) => {
        const href = `/${locale}${rest === "/" ? "" : rest}`;
        const active = locale === lang;
        return (
          <Link
            key={locale}
            href={href}
            aria-current={active ? "true" : undefined}
            className={cn(
              "rounded-full px-2.5 py-1 uppercase transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-secondary",
              active
                ? scrolled
                  ? "bg-primary-dark text-white"
                  : "bg-white text-primary-dark"
                : scrolled
                  ? "text-primary/50 hover:text-primary"
                  : "text-white/50 hover:text-white"
            )}
          >
            {locale}
          </Link>
        );
      })}
    </div>
  );
}
