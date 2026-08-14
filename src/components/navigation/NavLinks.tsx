"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";
import { NavigationItem } from "./NavigationItem";
import { MegaMenu } from "./MegaMenu";
import { getSimpleLinks, getMegaMenus } from "@/data/navigation";
import type { Locale } from "@/lib/i18n-config";
import type { Messages } from "@/messages";

interface NavLinksProps {
  scrolled: boolean;
  lang: Locale;
  t: Messages;
}

/**
 * Built on Radix's NavigationMenu (Root/Content/Viewport) — see
 * ui/navigation-menu.tsx for why: it gives single-open enforcement,
 * hover-intent open/close timing, the trigger-to-panel safe area, and
 * keyboard navigation (Escape, Tab, Arrow keys) as built-in, tested
 * behavior instead of hand-rolled logic that kept regressing.
 *
 * `value` is the one source of truth for which menu is open — there is no
 * parallel boolean per menu. A pathname-change effect resets it on every
 * completed navigation as a final safety net, on top of each link's own
 * onClick already closing it.
 */
export function NavLinks({ scrolled, lang, t }: NavLinksProps) {
  const pathname = usePathname();
  const [value, setValue] = useState("");
  const simpleLinks = getSimpleLinks(lang, t);
  const megaMenus = getMegaMenus(lang, t);

  useEffect(() => {
    setValue("");
  }, [pathname]);

  return (
    <NavigationMenu
      dir={lang === "ar" ? "rtl" : "ltr"}
      value={value}
      onValueChange={setValue}
      delayDuration={150}
      aria-label="Primary"
      className="hidden lg:block"
    >
      <NavigationMenuList>
        {megaMenus.map((menu) => (
          <NavigationMenuItem key={menu.key} value={menu.key}>
            <NavigationMenuTrigger>
              <NavigationItem label={menu.label} chevron open={value === menu.key} scrolled={scrolled} />
            </NavigationMenuTrigger>
            <NavigationMenuContent>
              <MegaMenu menu={menu} onNavigate={() => setValue("")} />
            </NavigationMenuContent>
          </NavigationMenuItem>
        ))}

        {simpleLinks.map((link) => (
          <NavigationMenuItem key={link.href}>
            <NavigationMenuLink asChild>
              <Link href={link.href} onClick={() => setValue("")}>
                <NavigationItem label={link.label} active={pathname === link.href} scrolled={scrolled} />
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
