import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const features = [
  "Unlimited vehicle listings",
  "Professional website template",
  "Built-in CRM & lead management",
  "Mobile-responsive design",
  "SEO optimization included",
  "Automatic inventory updates",
  "Customer inquiry tracking",
  "Analytics & reporting",
  "Free SSL certificate",
  "Priority support"
];

export default function PricingSection() {
  const scrollToForm = () => {
    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-16 md:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto">
            Everything you need to run your dealership online for one low monthly price
          </p>
        </div>
        
        <div className="max-w-md mx-auto">
          <Card className="p-8 md:p-12 border-2 border-primary shadow-2xl hover:shadow-xl transition-all" data-testid="card-pricing">
            <div className="text-center mb-8">
              <div className="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
                Most Popular
              </div>
              <div className="mb-4">
                <span className="text-5xl md:text-6xl font-bold">€199</span>
                <span className="text-muted-foreground text-xl">/month</span>
              </div>
              <p className="text-muted-foreground">Everything included. No hidden fees.</p>
            </div>
            
            <div className="space-y-3 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3" data-testid={`feature-item-${index}`}>
                  <div className="flex-shrink-0 h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                  <span className="text-foreground">{feature}</span>
                </div>
              ))}
            </div>
            
            <Button 
              className="w-full bg-[hsl(25_95%_55%)] hover:bg-[hsl(25_95%_50%)] text-white py-6 text-lg font-semibold shadow-lg border border-[hsl(25_95%_45%)]"
              onClick={scrollToForm}
              data-testid="button-start-trial"
            >
              Start Free Trial
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
}
