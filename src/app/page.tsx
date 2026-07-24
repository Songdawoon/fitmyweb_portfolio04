import { Header } from "@/components/Header";
import { MobileCTA } from "@/components/MobileCTA";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Situation } from "@/components/sections/Situation";
import { Plans } from "@/components/sections/Plans";
import { Menu } from "@/components/sections/Menu";
import { Subscription } from "@/components/sections/Subscription";
import { Standards } from "@/components/sections/Standards";
import { Diagnosis } from "@/components/sections/Diagnosis";
import { Office } from "@/components/sections/Office";
import { Delivery } from "@/components/sections/Delivery";
import { Content } from "@/components/sections/Content";
import { Faq } from "@/components/sections/Faq";
import { Brand } from "@/components/sections/Brand";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Marquee />
        <Situation />
        <Plans />
        <Menu />
        <Subscription />
        <Standards />
        <Diagnosis />
        <Office />
        <Delivery />
        <Content />
        <Faq />
        <Brand />
      </main>
      <Footer />
      <MobileCTA />
    </>
  );
}
