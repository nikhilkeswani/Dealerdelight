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
      <div className="absolute inset-0 bg-black/50" />
      
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-8 lg:px-12 py-28 text-center">
        <h1 className="font-heading font-semibold text-white text-5xl md:text-6xl lg:text-7xl mb-8 leading-tight tracking-tight">
          Modern Websites & CRM for Auto Dealerships
        </h1>
        <p className="text-white/90 text-xl md:text-2xl mb-12 max-w-2xl mx-auto leading-relaxed">
          The complete platform for dealerships to sell more cars online. Beautiful websites, powerful CRM, seamless inventory management.
        </p>
        
        <div className="flex flex-col gap-6 items-center">
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-7 text-lg font-medium shadow-lg hover:shadow-xl transition-all"
            onClick={scrollToSignup}
            data-testid="button-hero-cta"
          >
            Book My Free Demo
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <p className="text-white/75 text-base">
            See how DealerDelight can transform your dealership
          </p>
        </div>
      </div>
    </section>
  );
}
