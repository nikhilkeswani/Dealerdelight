import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";
import testimonial1 from "@assets/stock_images/professional_busines_c76ca393.jpg";
import testimonial2 from "@assets/stock_images/professional_busines_c3aa7ee7.jpg";
import testimonial3 from "@assets/stock_images/professional_busines_e9f909b9.jpg";

const testimonials = [
  {
    name: "Michael Rodriguez",
    role: "Owner, Elite Auto Sales",
    image: testimonial1,
    quote: "DealerDelight transformed our business. We went from 5 online sales per month to 47. The platform pays for itself many times over.",
    result: "+840% online sales"
  },
  {
    name: "Sarah Chen",
    role: "General Manager, Premium Motors",
    image: testimonial2,
    quote: "Finally, a platform that actually works for car dealers. Our website looks amazing and the CRM keeps our team organized. Worth every penny.",
    result: "3x more qualified leads"
  },
  {
    name: "James Thompson",
    role: "Owner, Thompson Automotive Group",
    image: testimonial3,
    quote: "We saved over $10,000 in the first year by ditching our expensive agency. DealerDelight gives us everything we need at a fraction of the cost.",
    result: "$10K+ saved annually"
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-16 md:py-24 lg:py-32 bg-muted">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl mb-4">
            Loved by Dealership Owners
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto">
            See how DealerDelight is helping dealerships sell more cars and grow their business
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-8 hover-elevate active-elevate-2 transition-all" data-testid={`testimonial-${index}`}>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-[hsl(25_95%_55%)] text-[hsl(25_95%_55%)]" />
                ))}
              </div>
              
              <p className="text-foreground text-base leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </p>
              
              <div className="flex items-center gap-4 mb-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
              
              <div className="pt-4 border-t">
                <div className="text-sm font-semibold text-primary">{testimonial.result}</div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
