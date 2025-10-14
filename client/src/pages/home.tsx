import HeroSection from "@/components/HeroSection";
import InstantPreviewSection from "@/components/InstantPreviewSection";
import SocialProofSection from "@/components/SocialProofSection";
import ProblemsSection from "@/components/ProblemsSection";
import PlatformDemo from "@/components/PlatformDemo";
import CTASection from "@/components/CTASection";
import ResultsSection from "@/components/ResultsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import TemplatesSection from "@/components/TemplatesSection";
import PricingSection from "@/components/PricingSection";
import SignupSection from "@/components/SignupSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <InstantPreviewSection />
      <SocialProofSection />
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
  );
}
