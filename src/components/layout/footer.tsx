import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { NewsletterForm } from "@/components/layout/newsletter-form";

function LinkedinGlyph(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M6.94 8.5H3.56V20.4h3.38V8.5ZM5.25 3.6a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.4 20.4h-3.37v-6.24c0-1.49-.03-3.4-2.07-3.4-2.08 0-2.4 1.62-2.4 3.3v6.34H9.2V8.5h3.24v1.63h.05c.45-.86 1.56-1.76 3.2-1.76 3.43 0 4.06 2.25 4.06 5.18v6.85Z" />
    </svg>
  );
}

function InstagramGlyph(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.1" cy="6.9" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function XGlyph(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M4 4l16 16M20 4 4 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

const serviceLinks = [
  { label: "Web Development", href: "/services#saas" },
  { label: "Mobile Apps", href: "/services#mobile" },
  { label: "CRM / ERP", href: "/services#enterprise" },
  { label: "AI Automation", href: "/services#ai" },
  { label: "Cloud Solutions", href: "/services#cloud" },
  { label: "DevOps", href: "/services#cloud" },
];

const solutionLinks = [
  { label: "Real Estate", href: "/services#real-estate" },
  { label: "Marketplace", href: "/services#marketplace" },
  { label: "Business Software", href: "/services#enterprise" },
  { label: "Startups", href: "/case-studies" },
  { label: "Enterprise", href: "/case-studies" },
];

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Careers", href: "/about#careers" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-primary-dark text-white/70">
      <div className="mesh-gradient-dark absolute inset-0 opacity-60" />
      <div className="container-px relative mx-auto max-w-7xl pt-20">
        <div className="grid grid-cols-1 gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo theme="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/50">
              Software engineering agency based in Dubai, UAE. Building scalable digital
              solutions for businesses worldwide.
            </p>
            <div className="mt-6 flex gap-3">
              {[LinkedinGlyph, InstagramGlyph, XGlyph].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/60 transition-all hover:border-secondary/40 hover:text-secondary-light"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterColumn title="Services" links={serviceLinks} />
          <FooterColumn title="Solutions" links={solutionLinks} />
          <FooterColumn title="Company" links={companyLinks} />

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-white/50">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary-light" />
                Dubai, UAE
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-secondary-light" />
                info@mateenex.com
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-secondary-light" />
                +971 50 123 4567
              </li>
            </ul>

            <h4 className="mt-7 text-sm font-semibold uppercase tracking-wider text-white">
              Insights
            </h4>
            <p className="mt-3 text-sm text-white/50">Get the latest on tech, products, and growth.</p>
            <NewsletterForm />
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/8 py-8 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Mateenex. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="transition-colors hover:text-white/70">
              Privacy Policy
            </Link>
            <Link href="#" className="transition-colors hover:text-white/70">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h4 className="text-sm font-semibold uppercase tracking-wider text-white">{title}</h4>
      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className="text-sm text-white/50 transition-colors hover:text-secondary-light">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
