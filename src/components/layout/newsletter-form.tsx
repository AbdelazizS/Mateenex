"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/lib/i18n-config";

type Status = "idle" | "submitting" | "success" | "error";

const copy = {
  en: {
    placeholder: "Enter your email",
    subscribe: "Subscribe",
    success: "Subscribed — thanks for joining.",
    genericError: "Something went wrong. Please try again.",
  },
  ar: {
    placeholder: "أدخل بريدك الإلكتروني",
    subscribe: "اشترك",
    success: "تم الاشتراك — شكرًا لانضمامك.",
    genericError: "حدث خطأ ما. حاول مرة أخرى.",
  },
};

export function NewsletterForm({ lang }: { lang: Locale }) {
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
      const res = await fetch("/api/newsletter", {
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
      setErrorMessage(t.genericError);
    }
  };

  if (status === "success") {
    return (
      <div className="mt-3 flex w-full max-w-sm items-center gap-2 rounded-full border border-secondary/30 bg-secondary/10 px-4 py-2 text-xs font-medium text-secondary-light">
        <Check className="h-3.5 w-3.5 shrink-0" />
        {t.success}
      </div>
    );
  }

  return (
    <div className="mt-3 w-full max-w-sm">
      <form className="flex items-center gap-2" onSubmit={handleSubmit}>
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          className="absolute h-0 w-0 opacity-0"
          aria-hidden="true"
        />
        <Input
          type="email"
          name="email"
          required
          placeholder={t.placeholder}
          className="h-9 rounded-full border-white/10 bg-white/5 px-3.5 py-0 text-xs text-white placeholder:text-white/30 focus-visible:border-secondary"
        />
        <Button
          type="submit"
          size="sm"
          variant="gold"
          disabled={status === "submitting"}
          className="h-9 w-9 shrink-0 rounded-full p-0"
        >
          {status === "submitting" ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
          )}
          <span className="sr-only">{t.subscribe}</span>
        </Button>
      </form>
      {status === "error" && <p className="mt-2 text-xs text-red-300">{errorMessage}</p>}
    </div>
  );
}
