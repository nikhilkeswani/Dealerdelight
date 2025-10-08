import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import classicTemplate from "@assets/generated_images/Classic_dealership_website_template_404ca4c1.png";
import premiumTemplate from "@assets/generated_images/Premium_dealership_website_template_f1aa2205.png";
import modernTemplate from "@assets/generated_images/Modern_dealership_website_template_e9a910bd.png";

const templates = [
  {
    name: "Classic Pro",
    image: classicTemplate,
    description: "Clean and professional design perfect for traditional dealerships"
  },
  {
    name: "Luxury Elite",
    image: premiumTemplate,
    description: "Premium dark theme ideal for luxury and high-end vehicle brands"
  },
  {
    name: "Modern Edge",
    image: modernTemplate,
    description: "Contemporary design with bold colors for forward-thinking dealers"
  }
];

export default function TemplatesSection() {
  const [, setLocation] = useLocation();

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-muted">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl mb-4">
            Professional Templates
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto">
            Choose from our collection of stunning templates designed specifically for auto dealerships
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {templates.map((template, index) => (
            <Card 
              key={index} 
              className="overflow-hidden hover-elevate active-elevate-2 transition-all group"
              data-testid={`card-template-${index}`}
            >
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={template.image} 
                  alt={template.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="font-semibold text-xl mb-2">{template.name}</h3>
                <p className="text-muted-foreground mb-4">{template.description}</p>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => setLocation('/demo')}
                  data-testid={`button-view-demo-${index}`}
                >
                  View Demo
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
