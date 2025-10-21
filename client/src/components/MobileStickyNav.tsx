import { Button } from "@/components/ui/button";

export function MobileStickyHeader() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header 
      className="md:hidden fixed top-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-b z-50"
      data-testid="mobile-sticky-header"
    >
      <nav className="flex items-center justify-around py-3 px-4">
        <button 
          onClick={() => scrollToSection('platform-demo')}
          className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          data-testid="link-demo"
        >
          Demo
        </button>
        <button 
          onClick={() => scrollToSection('templates')}
          className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          data-testid="link-templates"
        >
          Templates
        </button>
        <button 
          onClick={() => scrollToSection('pricing')}
          className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          data-testid="link-pricing"
        >
          Pricing
        </button>
      </nav>
    </header>
  );
}

export function MobileStickyBottomCTA() {
  const scrollToSignup = () => {
    document.getElementById('signup-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div 
      className="md:hidden fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-t z-50 p-4"
      data-testid="mobile-sticky-bottom-cta"
    >
      <Button 
        size="lg"
        className="w-full gradient-bg text-white font-semibold"
        onClick={scrollToSignup}
        data-testid="button-book-demo-sticky"
      >
        Book Free Demo
      </Button>
    </div>
  );
}
