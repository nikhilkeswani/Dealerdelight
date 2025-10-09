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
    <section className="py-20 md:py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="text-center mb-20">
          <h2 className="font-heading font-semibold text-3xl md:text-4xl lg:text-5xl mb-6">
            Professional Templates
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
            Choose from our collection of stunning templates designed specifically for auto dealerships
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {templates.map((template, index) => (
            <Card 
              key={index} 
              className="overflow-hidden hover-elevate active-elevate-2 transition-all border"
              data-testid={`card-template-${index}`}
            >
              <div className="relative aspect-video overflow-hidden bg-muted/30">
                <img 
                  src={template.image} 
                  alt={template.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-8">
                <h3 className="font-medium text-lg md:text-xl mb-3">{template.name}</h3>
                <p className="text-muted-foreground text-sm mb-6 leading-relaxed">{template.description}</p>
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
