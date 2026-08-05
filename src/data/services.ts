import {
  Building2,
  ShoppingCart,
  Briefcase,
  Smartphone,
  Cloud,
  Bot,
  Network,
  LayoutGrid,
} from "lucide-react";
import type { ServiceItem } from "@/types";

export const services: ServiceItem[] = [
  {
    icon: Building2,
    title: "Real Estate Platforms",
    description:
      "End-to-end real estate solutions with property management, CRM, booking, and maps.",
    href: "/services#real-estate",
  },
  {
    icon: ShoppingCart,
    title: "Marketplace Development",
    description:
      "Scalable multi-vendor marketplaces with payments, logistics, and analytics.",
    href: "/services#marketplace",
  },
  {
    icon: Briefcase,
    title: "Business Software",
    description:
      "Custom CRM, ERP, HRMS, and workflow automation for modern enterprises.",
    href: "/services#enterprise",
  },
  {
    icon: Smartphone,
    title: "Mobile Applications",
    description:
      "Cross-platform mobile apps with Flutter, React Native, and native development.",
    href: "/services#mobile",
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description:
      "Cloud architecture, DevOps, CI/CD pipelines, and infrastructure monitoring.",
    href: "/services#cloud",
  },
  {
    icon: Bot,
    title: "AI Automation",
    description:
      "Intelligent workflow automation and AI-driven tooling for business processes.",
    href: "/services#ai",
  },
  {
    icon: Network,
    title: "API Development",
    description:
      "Robust, well-documented APIs and platform integrations that scale with you.",
    href: "/services#api",
  },
  {
    icon: LayoutGrid,
    title: "SaaS Platforms",
    description:
      "Multi-tenant SaaS products engineered for growth, security, and reliability.",
    href: "/services#saas",
  },
];
