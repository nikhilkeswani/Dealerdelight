import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const features = [
  "Unlimited vehicle listings",
  "Professional website templates",
  "Built-in CRM & lead management",
  "Mobile-responsive design",
  "SEO optimization included",
  "Automatic inventory sync",
  "Analytics & reporting dashboard",
  "Email & SMS notifications",
  "Free SSL & hosting",
  "Priority customer support"
];

export default function PricingSection() {
  const scrollToSignup = () => {
    document.getElementById('signup-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 md:py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="text-center mb-20">
          <h2 className="font-heading font-semibold text-3xl md:text-4xl lg:text-5xl mb-6 text-foreground">
            Simple, Transparent Pricing
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
            Everything you need to run your dealership online. One simple price.
          </p>
        </div>
        
        <div className="max-w-xl mx-auto">
          <Card className="p-12 md:p-14 border transition-all" data-testid="card-pricing">            
            <div className="text-center mb-10">
              <div className="mb-6">
                <span className="text-5xl md:text-6xl font-semibold text-foreground">€199</span>
                <span className="text-muted-foreground text-xl">/month</span>
              </div>
              <p className="text-muted-foreground text-sm">All features included. Cancel anytime.</p>
            </div>
            
            <div className="space-y-4 mb-10">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3" data-testid={`feature-item-${index}`}>
                  <div className="flex-shrink-0 h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                  <span className="text-foreground text-sm">{feature}</span>
                </div>
              ))}
            </div>
            
            <Button 
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-base font-medium"
              onClick={scrollToSignup}
              data-testid="button-start-trial"
            >
              Book My Free Demo
            </Button>
            
            <p className="text-center text-sm text-muted-foreground mt-6">
              See how DealerDelight can transform your dealership
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
