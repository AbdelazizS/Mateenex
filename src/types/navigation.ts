import type { LucideIcon } from "lucide-react";

export interface SimpleNavLink {
  label: string;
  href: string;
}

export interface MegaMenuLinkItem {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
}

export interface FeaturedCard {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
}

export interface MegaMenuConfig {
  key: string;
  label: string;
  items: MegaMenuLinkItem[];
  featured?: FeaturedCard;
  columns?: 1 | 2;
}
