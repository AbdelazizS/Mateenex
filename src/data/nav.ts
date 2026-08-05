import type { NavItem } from "@/types";

export const navItems: NavItem[] = [
  {
    label: "Solutions",
    items: [
      { label: "Real Estate Platforms", href: "/services#real-estate", description: "Listings, CRM, and booking engines" },
      { label: "Marketplace Development", href: "/services#marketplace", description: "Multi-vendor commerce at scale" },
      { label: "Enterprise Software", href: "/services#enterprise", description: "CRM, ERP, and internal tools" },
      { label: "AI Automation", href: "/services#ai", description: "Workflow and process automation" },
    ],
  },
  {
    label: "Services",
    items: [
      { label: "SaaS Platforms", href: "/services#saas", description: "Multi-tenant products, built to scale" },
      { label: "Mobile Apps", href: "/services#mobile", description: "iOS, Android, and cross-platform" },
      { label: "Cloud Infrastructure", href: "/services#cloud", description: "DevOps, CI/CD, and monitoring" },
      { label: "API Development", href: "/services#api", description: "Integrations and platform APIs" },
    ],
  },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];
