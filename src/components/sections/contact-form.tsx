"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { Input, Textarea } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/lib/i18n-config";

type Status = "idle" | "submitting" | "success" | "error";

const copy = {
  en: {
    fullName: "Full name",
    namePlaceholder: "Your name",
    workEmail: "Work email",
    company: "Company",
    companyPlaceholder: "Company name",
    budget: "Budget range",
    budgetPlaceholder: "e.g. AED 100k–250k",
    projectDetails: "Project details",
    detailsPlaceholder: "Tell us about your project, timeline, and goals",
    sending: "Sending",
    send: "Send Message",
    genericError: "Something went wrong. Please try again.",
    connectionError: "Something went wrong. Please check your connection and try again.",
    successTitle: "Message sent",
    successBody: "Thanks for reaching out. Our team will review your project details and get back to you within one business day.",
  },
  ar: {
    fullName: "الاسم الكامل",
    namePlaceholder: "اسمك",
    workEmail: "بريد العمل الإلكتروني",
    company: "الشركة",
    companyPlaceholder: "اسم الشركة",
    budget: "نطاق الميزانية",
    budgetPlaceholder: "مثال: 100 - 250 ألف درهم",
    projectDetails: "تفاصيل المشروع",
    detailsPlaceholder: "أخبرنا عن مشروعك والجدول الزمني والأهداف",
    sending: "جارٍ الإرسال",
    send: "إرسال الرسالة",
    genericError: "حدث خطأ ما. حاول مرة أخرى.",
    connectionError: "حدث خطأ ما. تحقق من اتصالك وحاول مرة أخرى.",
    successTitle: "تم إرسال الرسالة",
    successBody: "شكرًا لتواصلك معنا. سيراجع فريقنا تفاصيل مشروعك ويعاود التواصل خلال يوم عمل واحد.",
  },
};

export function ContactForm({ lang }: { lang: Locale }) {
  const t = copy[lang];
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();

      if (!res.ok || !result.ok) {
        setStatus("error");
        setErrorMessage(result.error || t.genericError);
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage(t.connectionError);
    }
  };

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex h-full flex-col items-center justify-center rounded-3xl border border-primary/8 bg-white p-14 text-center shadow-soft"
      >
        <CheckCircle2 className="h-12 w-12 text-success" />
        <h3 className="mt-5 text-xl font-semibold text-primary">{t.successTitle}</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-dark/55">{t.successBody}</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-primary/8 bg-white p-8 shadow-soft">
      {/* Honeypot — hidden from real users, bots tend to fill every field */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="absolute h-0 w-0 opacity-0"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-dark/40">
            {t.fullName}
          </label>
          <Input name="name" required placeholder={t.namePlaceholder} />
        </div>
        <div>
          <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-dark/40">
            {t.workEmail}
          </label>
          <Input name="email" required type="email" placeholder="you@company.com" />
        </div>
        <div>
          <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-dark/40">
            {t.company}
          </label>
          <Input name="company" placeholder={t.companyPlaceholder} />
        </div>
        <div>
          <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-dark/40">
            {t.budget}
          </label>
          <Input name="budget" placeholder={t.budgetPlaceholder} />
        </div>
        <div className="sm:col-span-2">
          <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-dark/40">
            {t.projectDetails}
          </label>
          <Textarea name="message" required rows={5} placeholder={t.detailsPlaceholder} />
        </div>
      </div>

      {status === "error" && (
        <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <Button
        type="submit"
        size="lg"
        variant="gold"
        disabled={status === "submitting"}
        className="mt-6 w-full sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            {t.sending} <Loader2 className="h-4 w-4 animate-spin" />
          </>
        ) : (
          <>
            {t.send} <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
          </>
        )}
      </Button>
    </form>
  );
}
