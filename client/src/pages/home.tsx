import HeroSection from "@/components/HeroSection";
import SocialProofSection from "@/components/SocialProofSection";
import PlatformDemo from "@/components/PlatformDemo";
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
      <SocialProofSection />
      <PlatformDemo />
      <ResultsSection />
      <TestimonialsSection />
      <TemplatesSection />
      <PricingSection />
      <SignupSection />
      <Footer />
    </div>
  );
}
