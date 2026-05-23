"use client";

import { useGSAPScroll } from "@/hooks/useGSAPScroll";
import Navigation from "@/components/Navigation";
import Hero from "@/components/sections/Hero";
import DeviceReveal from "@/components/sections/DeviceReveal";
import Specifications from "@/components/sections/Specifications";
import AIExperience from "@/components/sections/AIExperience";
import CameraExperience from "@/components/sections/CameraExperience";
import Performance from "@/components/sections/Performance";
import Pricing from "@/components/sections/Pricing";
import Footer from "@/components/sections/Footer";

export default function PageContent() {
  useGSAPScroll();

  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <DeviceReveal />
        <Specifications />
        <AIExperience />
        <CameraExperience />
        <Performance />
        <Pricing />
        <Footer />
      </main>
    </>
  );
}
