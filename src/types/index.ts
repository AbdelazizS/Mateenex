import type { LucideIcon } from "lucide-react";

export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem {
  label: string;
  href?: string;
  items?: NavLink[];
}

export interface ServiceItem {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
}

export interface ProductItem {
  tag: string;
  title: string;
  description: string;
  href: string;
  accent: "primary" | "secondary" | "accent";
}

export interface StatItem {
  icon: LucideIcon;
  value: number;
  suffix: string;
  label: string;
  description: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export interface TechItem {
  name: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  rating: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface WhyItem {
  icon: LucideIcon;
  title: string;
  description: string;
}
