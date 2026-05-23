import { Clients } from "@/components/Clients";
import { Contact } from "@/components/Contact";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Method } from "@/components/Method";
import { Pricing } from "@/components/Pricing";
import { SectionDivider } from "@/components/SectionDivider";
import { Stats } from "@/components/Stats";

export default function Home() {
  return (
    <>
      <Hero />
      <SectionDivider />
      <Stats />
      <Method />
      <SectionDivider />
      <Pricing />
      <SectionDivider />
      <Clients />
      <SectionDivider />
      <Contact />
      <SectionDivider />
      <FAQ />
      <FinalCTA />
      <Footer />
    </>
  );
}
