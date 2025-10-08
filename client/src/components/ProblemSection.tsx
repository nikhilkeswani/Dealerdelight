import { DollarSign, Boxes, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";

const problems = [
  {
    icon: DollarSign,
    title: "Expensive Agencies",
    description: "Paying $5,000+ for a basic website that takes months to build and costs extra for every update."
  },
  {
    icon: Boxes,
    title: "Separate CRM Systems",
    description: "Juggling multiple tools for inventory, customer management, and your website - nothing works together."
  },
  {
    icon: Zap,
    title: "Slow, Outdated Sites",
    description: "Your website loads slowly, looks outdated, and doesn't showcase your inventory the way modern buyers expect."
  }
];

export default function ProblemSection() {
  return (
    <section className="py-16 md:py-24 lg:py-32 bg-muted">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl mb-4">
            The Problems Dealers Face
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto">
            Running a successful dealership is hard enough without technology holding you back
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {problems.map((problem, index) => (
            <Card 
              key={index} 
              className="p-8 hover-elevate active-elevate-2 transition-all"
              data-testid={`card-problem-${index}`}
            >
              <div className="flex justify-center mb-6">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <problem.icon className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="font-semibold text-xl mb-3 text-center">{problem.title}</h3>
              <p className="text-muted-foreground text-center leading-relaxed">
                {problem.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
