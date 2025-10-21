import HeroSection from "@/components/HeroSection";
import InstantPreviewSection from "@/components/InstantPreviewSection";
import ProblemsSection from "@/components/ProblemsSection";
import PlatformDemo from "@/components/PlatformDemo";
import CTASection from "@/components/CTASection";
import ResultsSection from "@/components/ResultsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import TemplatesSection from "@/components/TemplatesSection";
import PricingSection from "@/components/PricingSection";
import SignupSection from "@/components/SignupSection";
import Footer from "@/components/Footer";
import { MobileStickyHeader, MobileStickyBottomCTA } from "@/components/MobileStickyNav";

export default function Home() {
  return (
    <div className="min-h-screen">
      <MobileStickyHeader />
      <div className="md:mb-0 mb-20 md:pt-0 pt-14">
        <HeroSection />
        <InstantPreviewSection />
        <ProblemsSection />
        <PlatformDemo />
        <CTASection />
        <ResultsSection />
        <TestimonialsSection />
        <TemplatesSection />
        <PricingSection />
        <SignupSection />
        <Footer />
      </div>
      <MobileStickyBottomCTA />
    </div>
  );
}
