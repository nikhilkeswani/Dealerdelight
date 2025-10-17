import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Sparkles } from "lucide-react";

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
    <section id="pricing" className="py-16 md:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="font-bold text-4xl md:text-5xl lg:text-6xl mb-6">
            <span className="gradient-text-blue-purple">Simple Pricing</span>
            <br />
            <span className="text-foreground">Powerful Platform</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Everything you need to run your dealership online. One price, all features included.
          </p>
        </div>
        
        <div className="max-w-xl mx-auto">
          <Card className="p-12 md:p-14 border-2 border-primary/30 shadow-2xl bg-gradient-to-br from-primary/5 to-primary-purple/5" data-testid="card-pricing">
            <div className="flex justify-center mb-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 gradient-bg text-white rounded-full text-sm font-semibold">
                <Sparkles className="h-4 w-4" />
                Best Value
              </div>
            </div>
            
            <div className="text-center mb-10">
              <div className="mb-6">
                <span className="text-6xl md:text-7xl font-bold gradient-text-blue-purple">€199</span>
                <span className="text-muted-foreground text-2xl">/month</span>
              </div>
              <p className="text-muted-foreground">All features included. Cancel anytime.</p>
            </div>
            
            <div className="space-y-4 mb-10">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3" data-testid={`feature-item-${index}`}>
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-gradient-to-br from-primary to-primary-purple flex items-center justify-center shadow-sm">
                    <Check className="h-3 w-3 text-white" />
                  </div>
                  <span className="text-foreground font-medium text-sm">{feature}</span>
                </div>
              ))}
            </div>
            
            <Button 
              className="w-full gradient-bg text-white py-7 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all hover:scale-105"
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
