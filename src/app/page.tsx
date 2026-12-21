import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Motion } from "@/components/motion/Motion";
import { Hero } from "@/components/sections/Hero";
import { Work } from "@/components/sections/Work";
import { Pricing } from "@/components/sections/Pricing";
import { Hosting } from "@/components/sections/Hosting";
import { Process } from "@/components/sections/Process";
import { Faq } from "@/components/sections/Faq";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { buildJsonLd, serializeJsonLd } from "@/lib/jsonld";

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildJsonLd()) }} />
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <Pricing />
        <Hosting />
        <Process />
        <Faq />
        <About />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
