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
    <section className="py-16 md:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl mb-4">
            <span className="bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
              Simple, Transparent Pricing
            </span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto">
            Everything you need to run your dealership online. Start free, upgrade anytime.
          </p>
        </div>
        
        <div className="max-w-lg mx-auto">
          <Card className="p-8 md:p-12 border-2 border-primary shadow-2xl hover:shadow-xl transition-all relative overflow-hidden" data-testid="card-pricing">
            <div className="absolute top-0 right-0 bg-gradient-to-br from-[hsl(25_95%_55%)] to-[hsl(25_95%_65%)] text-white px-6 py-2 rounded-bl-xl font-semibold text-sm">
              14-Day Free Trial
            </div>
            
            <div className="text-center mb-8 mt-8">
              <div className="mb-4">
                <span className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-[hsl(25_95%_55%)] bg-clip-text text-transparent">€199</span>
                <span className="text-muted-foreground text-xl">/month</span>
              </div>
              <p className="text-muted-foreground">All features included. Cancel anytime.</p>
            </div>
            
            <div className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3" data-testid={`feature-item-${index}`}>
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center">
                    <Check className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-foreground">{feature}</span>
                </div>
              ))}
            </div>
            
            <Button 
              className="w-full bg-[hsl(25_95%_55%)] hover:bg-[hsl(25_95%_50%)] text-white py-6 text-lg font-semibold shadow-lg border border-[hsl(25_95%_45%)]"
              onClick={scrollToSignup}
              data-testid="button-start-trial"
            >
              Start Your Free Trial
            </Button>
            
            <p className="text-center text-sm text-muted-foreground mt-4">
              No credit card required • Full access for 14 days
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
