import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sparkles, ArrowRight } from "lucide-react";

export default function InstantPreviewSection() {
  const [dealershipName, setDealershipName] = useState("");
  
  const displayName = dealershipName.trim() || "Your Dealership";
  
  // Sanitize name for URL: lowercase alphanumeric and hyphens only
  const sanitizedDomain = displayName
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '') || 'yourdealership';

  const scrollToSignup = () => {
    const signupSection = document.getElementById('signup-section');
    if (signupSection) {
      signupSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-semibold">Try It Instantly</span>
          </div>
          <h2 className="font-bold text-4xl md:text-5xl lg:text-6xl mb-6">
            <span className="gradient-text-blue-purple">See Your Dealership Online</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Type your dealership name below and watch your website come to life in real-time
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <Input
              type="text"
              placeholder="Enter your dealership name (e.g., Mike's Auto Sales)"
              value={dealershipName}
              onChange={(e) => setDealershipName(e.target.value)}
              className="h-16 text-lg px-6 border-2 focus:border-primary text-center font-semibold"
              data-testid="input-preview-dealership-name"
            />
          </div>

          <Card className="overflow-hidden shadow-2xl border-2" data-testid="card-preview-mockup">
            {/* Browser Chrome */}
            <div className="bg-muted/50 border-b px-4 py-2 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-red-500/60"></div>
                <div className="h-3 w-3 rounded-full bg-yellow-500/60"></div>
                <div className="h-3 w-3 rounded-full bg-green-500/60"></div>
              </div>
              <div className="flex-1 mx-4">
                <div className="bg-background/80 rounded px-3 py-1 text-xs text-muted-foreground">
                  {sanitizedDomain}.dealerdelight.com
                </div>
              </div>
            </div>

            {/* Website Preview */}
            <div className="bg-white">
              {/* Header */}
              <div className="border-b px-6 py-4 flex items-center justify-between bg-primary text-primary-foreground">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center font-bold text-sm">
                    {displayName.charAt(0).toUpperCase()}
                  </div>
                  <span className="font-bold text-lg">{displayName}</span>
                </div>
                <div className="hidden md:flex gap-6 text-sm">
                  <span>Inventory</span>
                  <span>About</span>
                  <span>Contact</span>
                </div>
              </div>

              {/* Hero Section */}
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 px-6 py-12 text-center">
                <h1 className="font-bold text-3xl md:text-4xl mb-4 gradient-text-blue-purple">
                  Welcome to {displayName}
                </h1>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-6">
                  Your trusted partner for quality vehicles
                </p>
                <div className="inline-block bg-primary text-primary-foreground px-6 py-2 rounded-md text-sm font-semibold">
                  Browse Inventory
                </div>
              </div>

              {/* Sample Vehicle Card */}
              <div className="px-6 py-8">
                <h3 className="font-semibold text-xl mb-4">Featured Vehicles</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="border rounded-lg overflow-hidden hover-elevate">
                    <div className="aspect-video bg-muted flex items-center justify-center">
                      <div className="text-center text-muted-foreground text-sm">
                        <div className="font-semibold">2024 BMW M3</div>
                        <div className="text-xs">Competition</div>
                      </div>
                    </div>
                    <div className="p-3 bg-card">
                      <div className="font-bold text-primary">$82,900</div>
                      <div className="text-xs text-muted-foreground">1,200 mi • Automatic</div>
                    </div>
                  </div>
                  <div className="border rounded-lg overflow-hidden hover-elevate">
                    <div className="aspect-video bg-muted flex items-center justify-center">
                      <div className="text-center text-muted-foreground text-sm">
                        <div className="font-semibold">2023 Mercedes</div>
                        <div className="text-xs">C-Class</div>
                      </div>
                    </div>
                    <div className="p-3 bg-card">
                      <div className="font-bold text-primary">$54,500</div>
                      <div className="text-xs text-muted-foreground">8,500 mi • Hybrid</div>
                    </div>
                  </div>
                  <div className="border rounded-lg overflow-hidden hover-elevate">
                    <div className="aspect-video bg-muted flex items-center justify-center">
                      <div className="text-center text-muted-foreground text-sm">
                        <div className="font-semibold">2024 Audi Q5</div>
                        <div className="text-xs">Premium</div>
                      </div>
                    </div>
                    <div className="p-3 bg-card">
                      <div className="font-bold text-primary">$49,900</div>
                      <div className="text-xs text-muted-foreground">2,100 mi • Automatic</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="border-t px-6 py-4 bg-muted/30 text-center text-sm text-muted-foreground">
                © 2024 {displayName}. All rights reserved.
              </div>
            </div>
          </Card>

          <div className="text-center mt-8">
            <Button
              size="lg"
              onClick={scrollToSignup}
              className="gradient-bg text-white text-lg font-semibold shadow-xl hover:shadow-2xl transition-all"
              data-testid="button-create-website"
            >
              Create My Full Website
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <p className="text-sm text-muted-foreground mt-4">
              No credit card required • See results instantly
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
