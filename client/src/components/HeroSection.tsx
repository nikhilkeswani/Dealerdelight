import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import heroImage from "@assets/generated_images/Modern_dealership_showroom_hero_image_7faa6060.png";

export default function HeroSection() {
  const scrollToForm = () => {
    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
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
          Modern Websites & CRM for<br />Auto Dealerships
        </h1>
        <p className="text-white/90 text-lg md:text-xl lg:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed">
          The all-in-one platform that helps dealerships sell more cars online. 
          Beautiful websites, powerful CRM, and inventory management in one place.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            className="bg-[hsl(25_95%_55%)] hover:bg-[hsl(25_95%_50%)] text-white px-8 py-6 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all border border-[hsl(25_95%_45%)]"
            onClick={scrollToForm}
            data-testid="button-hero-cta"
          >
            Get Started
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="backdrop-blur-md bg-white/10 border-2 border-white text-white hover:bg-white/20 px-8 py-6 text-lg font-semibold"
            data-testid="button-watch-demo"
          >
            <Play className="mr-2 h-5 w-5" />
            Watch Demo
          </Button>
        </div>
      </div>
    </section>
  );
}
