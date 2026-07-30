import { HeroSection } from "@/components/layout/home/HeroSection";
import { TrustIndicators } from "@/components/layout/home/TrustIndicators";
import { HowItWorks } from "@/components/layout/home/HowItWorks";
import { CategoryGrid } from "@/components/layout/home/CategoryGrid";
import { FeaturedCareers } from "@/components/layout/home/FeaturedCareers";
import { AlternativeRoutesDemo } from "@/components/layout/home/AlternativeRoutesDemo";
import { Testimonials } from "@/components/layout/home/Testimonials";
import { FaqSection } from "@/components/layout/home/FaqSection";
import { FinalCta } from "@/components/layout/home/FinalCta";

export default function Landing() {
  return (
    <>
      <HeroSection />
      <TrustIndicators />
      <HowItWorks />
      <CategoryGrid />
      <FeaturedCareers />
      <AlternativeRoutesDemo />
      <Testimonials />
      <FaqSection />
      <FinalCta />
    </>
  );
}
