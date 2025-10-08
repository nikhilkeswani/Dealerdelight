import { Card } from "@/components/ui/card";
import { Palette, Package, Users, BarChart, Zap, Shield } from "lucide-react";
import dashboardImage from "@assets/stock_images/modern_clean_compute_e4111ced.jpg";
import analyticsImage from "@assets/stock_images/modern_clean_compute_71d2de48.jpg";

const features = [
  {
    icon: Palette,
    title: "Beautiful Templates",
    description: "Launch your dealership website in minutes with professionally designed templates built for conversion.",
    image: dashboardImage
  },
  {
    icon: Package,
    title: "Smart Inventory",
    description: "Manage your entire vehicle inventory with automatic photo optimization and real-time updates across all platforms.",
    image: analyticsImage
  },
  {
    icon: Users,
    title: "Integrated CRM",
    description: "Track every lead, manage customer relationships, and automate follow-ups—all in one powerful platform."
  },
  {
    icon: BarChart,
    title: "Analytics Dashboard",
    description: "Get insights into your best-selling vehicles, top-performing listings, and conversion metrics in real-time."
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized for speed with instant page loads and seamless navigation to keep buyers engaged."
  },
  {
    icon: Shield,
    title: "Secure & Reliable",
    description: "Enterprise-grade security with 99.9% uptime and automatic backups to protect your business data."
  }
];

export default function ProductShowcase() {
  return (
    <section className="py-16 md:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl mb-4">
            <span className="bg-gradient-to-r from-foreground via-primary to-[hsl(25_95%_55%)] bg-clip-text text-transparent">
              Everything You Need to Sell More Cars
            </span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto">
            All the tools to run your dealership online in one powerful, easy-to-use platform
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {features.slice(0, 2).map((feature, index) => (
            <Card key={index} className="overflow-hidden hover-elevate active-elevate-2 transition-all" data-testid={`feature-card-${index}`}>
              <div className="aspect-video overflow-hidden bg-gradient-to-br from-primary/5 to-[hsl(25_95%_55%)]/5">
                <img 
                  src={feature.image} 
                  alt={feature.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8">
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary/20 to-[hsl(25_95%_55%)]/20 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-2xl">{feature.title}</h3>
                </div>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.slice(2).map((feature, index) => (
            <Card key={index + 2} className="p-6 hover-elevate active-elevate-2 transition-all" data-testid={`feature-card-${index + 2}`}>
              <div className="flex justify-center mb-4">
                <div className="h-14 w-14 rounded-lg bg-gradient-to-br from-primary/20 to-[hsl(25_95%_55%)]/20 flex items-center justify-center">
                  <feature.icon className="h-7 w-7 text-primary" />
                </div>
              </div>
              <h3 className="font-semibold text-lg mb-3 text-center">{feature.title}</h3>
              <p className="text-muted-foreground text-sm text-center leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
