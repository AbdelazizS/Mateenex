import { Hero } from "@/components/sections/hero";
import { ClientLogos } from "@/components/sections/client-logos";
import { Stats } from "@/components/sections/stats";
import { Services } from "@/components/sections/services";
import { Products } from "@/components/sections/products";
import { WhyMateenex } from "@/components/sections/why-mateenex";
import { Process } from "@/components/sections/process";
import { TechStack } from "@/components/sections/tech-stack";
import { Testimonials } from "@/components/sections/testimonials";
import { Faq } from "@/components/sections/faq";
import { Cta } from "@/components/sections/cta";

export default function Home() {
  return (
    <>
      <Hero />
      <ClientLogos />
      <Stats />
      <Services />
      <Products />
      <WhyMateenex />
      <Process />
      <TechStack />
      <Testimonials />
      <Faq />
      <Cta />
    </>
  );
}
