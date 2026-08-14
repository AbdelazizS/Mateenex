import { Hero } from "@/components/hero/Hero";
import { Stats } from "@/components/sections/stats";
import { Services } from "@/components/sections/services";
import { Products } from "@/components/sections/products";
import { WhyMateenex } from "@/components/sections/why-mateenex";
import { Process } from "@/components/sections/process";
import { TechStack } from "@/components/sections/tech-stack";
import { Testimonials } from "@/components/sections/testimonials";
import { Faq } from "@/components/sections/faq";
import { Cta } from "@/components/sections/cta";
import { isLocale } from "@/lib/i18n-config";
import { getMessages } from "@/messages";
import { notFound } from "next/navigation";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = await getMessages(lang);

  return (
    <>
      <Hero lang={lang} t={t} />
      <Stats lang={lang} />
      <Services lang={lang} t={t} />
      <Products lang={lang} t={t} />
      <WhyMateenex lang={lang} t={t} />
      <Process lang={lang} t={t} />
      <TechStack lang={lang} t={t} />
      <Testimonials lang={lang} t={t} />
      <Faq lang={lang} t={t} />
      <Cta lang={lang} t={t} />
    </>
  );
}
