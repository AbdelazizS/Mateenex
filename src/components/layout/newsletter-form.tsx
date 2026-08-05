"use client";

import { ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function NewsletterForm() {
  return (
    <form className="mt-3 flex items-center gap-2" onSubmit={(e) => e.preventDefault()}>
      <Input
        type="email"
        placeholder="Enter your email"
        className="h-11 border-white/10 bg-white/5 text-white placeholder:text-white/30 focus-visible:border-secondary"
      />
      <Button type="submit" size="sm" variant="gold" className="h-11 w-11 shrink-0 rounded-full p-0">
        <ArrowRight className="h-4 w-4" />
        <span className="sr-only">Subscribe</span>
      </Button>
    </form>
  );
}
