import { Card } from "@/components/ui/card";
import { TrendingUp, Users, DollarSign, Star } from "lucide-react";

const metrics = [
  {
    icon: Users,
    value: "500+",
    label: "Active Dealerships",
    gradient: "from-primary/20 to-primary-purple/20",
    iconBg: "from-primary to-primary-purple"
  },
  {
    icon: DollarSign,
    value: "$50M+",
    label: "In Sales Generated",
    gradient: "from-accent/20 to-primary/20",
    iconBg: "from-accent to-primary"
  },
  {
    icon: Star,
    value: "4.9/5",
    label: "Customer Rating",
    gradient: "from-primary-purple/20 to-accent-purple/20",
    iconBg: "from-amber-400 to-yellow-500"
  }
];

export default function SocialProofSection() {
  return (
    <section className="py-16 md:py-24 lg:py-32 border-b">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="text-center mb-12">
          <p className="text-muted-foreground text-sm uppercase tracking-wider font-semibold">
            Trusted by leading dealerships worldwide
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {metrics.map((metric, index) => (
            <Card 
              key={index} 
              className={`p-8 text-center hover-elevate transition-all bg-gradient-to-br ${metric.gradient} border-2`}
              data-testid={`metric-${index}`}
            >
              <div className="flex justify-center mb-6">
                <div className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${metric.iconBg} flex items-center justify-center shadow-lg`}>
                  <metric.icon className={`h-8 w-8 ${index === 2 ? 'text-white' : 'text-white'}`} />
                </div>
              </div>
              <div className="font-bold text-5xl md:text-6xl mb-3 gradient-text-blue-purple">
                {metric.value}
              </div>
              <p className="text-foreground font-medium text-sm md:text-base">{metric.label}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
