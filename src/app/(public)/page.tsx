"use client";

import { HeroSection } from "@/components/home/HeroSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { ApplianceGallerySection } from "@/components/home/ApplianceGallerySection";
import { BrandsSection } from "@/components/home/BrandsSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { FAQSection } from "@/components/home/FAQSection";
import { CTASection } from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <main className="flex flex-col min-h-screen bg-background">
      <HeroSection />
      <ServicesSection />
      <HowItWorksSection />
      <WhyChooseSection />
      <ApplianceGallerySection />
      <BrandsSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
    </main>
  );
}