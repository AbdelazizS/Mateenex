"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Input, Textarea } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex h-full flex-col items-center justify-center rounded-3xl border border-primary/8 bg-white p-14 text-center shadow-soft"
      >
        <CheckCircle2 className="h-12 w-12 text-success" />
        <h3 className="mt-5 text-xl font-semibold text-primary">Message sent</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-dark/55">
          Thanks for reaching out. Our team will review your project details and get back to
          you within one business day.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-primary/8 bg-white p-8 shadow-soft">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-dark/40">
            Full name
          </label>
          <Input required placeholder="Your name" />
        </div>
        <div>
          <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-dark/40">
            Work email
          </label>
          <Input required type="email" placeholder="you@company.com" />
        </div>
        <div>
          <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-dark/40">
            Company
          </label>
          <Input placeholder="Company name" />
        </div>
        <div>
          <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-dark/40">
            Budget range
          </label>
          <Input placeholder="e.g. AED 100k–250k" />
        </div>
        <div className="sm:col-span-2">
          <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-dark/40">
            Project details
          </label>
          <Textarea required rows={5} placeholder="Tell us about your project, timeline, and goals" />
        </div>
      </div>
      <Button type="submit" size="lg" variant="gold" className="mt-6 w-full sm:w-auto">
        Send Message <ArrowUpRight className="h-4 w-4" />
      </Button>
    </form>
  );
}
