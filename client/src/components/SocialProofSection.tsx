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
    <section className="py-20 md:py-28 border-b">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="text-center mb-16">
          <p className="text-muted-foreground text-sm uppercase tracking-wider font-medium">
            Trusted by leading dealerships worldwide
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {metrics.map((metric, index) => (
            <div key={index} className="text-center" data-testid={`metric-${index}`}>
              <div className="flex justify-center mb-6">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <metric.icon className="h-5 w-5 text-primary" />
                </div>
              </div>
              <div className="font-heading font-semibold text-4xl md:text-5xl mb-3 text-foreground">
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
