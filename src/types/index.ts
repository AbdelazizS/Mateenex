import type { LucideIcon } from "lucide-react";
import type { IconType } from "react-icons";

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
  index: string;
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
  capabilities: string[];
}

export interface ServiceCategory {
  index: string;
  title: string;
  items: ServiceItem[];
}

export interface CaseStudy {
  slug: string;
  index: string;
  featured: boolean;
  title: string;
  tagline: string;
  description: string;
  overview: string;
  industry: string;
  projectType: string;
  services: string[];
  capabilities: string[];
  image: string;
  /** Only present where we have real, specific project context — never invented. */
  challenge?: string;
  solution?: string;
  outcome?: string;
}

export interface StatItem {
  icon: LucideIcon;
  value: number;
  suffix: string;
  label: string;
  description: string;
  /** Renders in place of the animated count when the stat isn't a number (e.g. "Multiple"). */
  display?: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export interface TechItem {
  name: string;
  icon: IconType;
  color: string;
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
