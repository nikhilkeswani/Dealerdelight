import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@assets/generated_images/Modern_dealership_showroom_hero_image_7faa6060.png";

export default function HeroSection() {
  const scrollToSignup = () => {
    document.getElementById('signup-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-20 text-center">
        <h1 className="font-heading font-bold text-white text-4xl md:text-6xl lg:text-7xl mb-6 leading-tight">
          <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
            Modern Websites & CRM for<br />Auto Dealerships
          </span>
        </h1>
        <p className="text-white/90 text-lg md:text-xl lg:text-2xl mb-4 max-w-3xl mx-auto leading-relaxed">
          The all-in-one platform that helps dealerships sell more cars online.
        </p>
        <p className="text-white/80 text-base md:text-lg mb-12 max-w-2xl mx-auto">
          Beautiful websites, powerful CRM, and inventory management. Start selling in minutes, not months.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            className="bg-[hsl(25_95%_55%)] hover:bg-[hsl(25_95%_50%)] text-white px-8 py-6 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all border border-[hsl(25_95%_45%)]"
            onClick={scrollToSignup}
            data-testid="button-hero-cta"
          >
            Start Free Trial
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <p className="text-white/70 text-sm">
            No credit card required • 14-day free trial
          </p>
        </div>
      </div>
    </section>
  );
}
