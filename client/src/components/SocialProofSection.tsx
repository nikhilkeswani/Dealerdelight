import { TrendingUp, Users, DollarSign } from "lucide-react";

const metrics = [
  {
    icon: Users,
    value: "500+",
    label: "Active Dealerships"
  },
  {
    icon: DollarSign,
    value: "$50M+",
    label: "In Sales Generated"
  },
  {
    icon: TrendingUp,
    value: "4.9/5",
    label: "Customer Rating"
  }
];

export default function SocialProofSection() {
  return (
    <section className="py-12 md:py-16 border-b bg-gradient-to-b from-background to-muted/30">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-muted-foreground text-sm uppercase tracking-wide font-semibold mb-6">
            Trusted by leading dealerships worldwide
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {metrics.map((metric, index) => (
            <div key={index} className="text-center" data-testid={`metric-${index}`}>
              <div className="flex justify-center mb-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <metric.icon className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div className="font-heading font-bold text-4xl md:text-5xl mb-2 bg-gradient-to-r from-primary to-[hsl(25_95%_55%)] bg-clip-text text-transparent">
                {metric.value}
              </div>
              <p className="text-muted-foreground text-sm md:text-base">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
