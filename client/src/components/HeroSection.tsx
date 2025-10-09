import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, Users, DollarSign } from "lucide-react";

export default function HeroSection() {
  const scrollToSignup = () => {
    document.getElementById('signup-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-primary/10 via-background to-primary-purple/10">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-20 md:py-28 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Headline & CTA */}
          <div className="text-center lg:text-left">
            <h1 className="font-bold text-5xl md:text-6xl lg:text-7xl mb-8 leading-tight">
              <span className="gradient-text-blue-purple">
                Modern Websites & CRM
              </span>
              <br />
              <span className="text-foreground">for Auto Dealerships</span>
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              The complete platform to sell more cars online. Beautiful websites, powerful CRM, and seamless inventory management — all in one place.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
              <Button 
                size="lg" 
                className="gradient-bg text-white px-8 py-6 text-lg font-semibold shadow-2xl hover:shadow-xl transition-all hover:scale-105 group"
                onClick={scrollToSignup}
                data-testid="button-hero-cta"
              >
                Book My Free Demo
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <p className="text-sm text-muted-foreground">
                See your dealership dashboard in action
              </p>
            </div>
          </div>

          {/* Right: Platform Preview Mockup */}
          <div className="relative hidden lg:block">
            <div className="relative bg-white rounded-2xl shadow-2xl p-6 border border-border">
              {/* Dashboard Header */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
                <h3 className="font-semibold text-lg text-foreground">Dealership Dashboard</h3>
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-accent/30"></div>
                  <div className="w-3 h-3 rounded-full bg-primary-purple/30"></div>
                  <div className="w-3 h-3 rounded-full bg-success/30"></div>
                </div>
              </div>

              {/* Metrics Cards */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-gradient-to-br from-primary/10 to-primary-purple/10 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                      <DollarSign className="h-4 w-4 text-primary" />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-foreground">$890K</div>
                  <div className="text-xs text-muted-foreground">Revenue</div>
                </div>

                <div className="bg-gradient-to-br from-accent/10 to-primary/10 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center">
                      <TrendingUp className="h-4 w-4 text-accent" />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-foreground">23</div>
                  <div className="text-xs text-muted-foreground">Cars Sold</div>
                </div>

                <div className="bg-gradient-to-br from-primary-purple/10 to-accent-purple/10 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-primary-purple/20 flex items-center justify-center">
                      <Users className="h-4 w-4 text-primary-purple" />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-foreground">47</div>
                  <div className="text-xs text-muted-foreground">Active Leads</div>
                </div>
              </div>

              {/* Chart Mockup */}
              <div className="bg-gradient-to-br from-muted/30 to-muted/10 rounded-xl p-4 h-32 flex items-end gap-2">
                <div className="flex-1 bg-gradient-to-t from-primary to-primary/60 rounded-t-lg" style={{height: '40%'}}></div>
                <div className="flex-1 bg-gradient-to-t from-primary to-primary/60 rounded-t-lg" style={{height: '65%'}}></div>
                <div className="flex-1 bg-gradient-to-t from-primary to-primary/60 rounded-t-lg" style={{height: '85%'}}></div>
                <div className="flex-1 bg-gradient-to-t from-primary to-primary/60 rounded-t-lg" style={{height: '70%'}}></div>
                <div className="flex-1 bg-gradient-to-t from-primary to-primary/60 rounded-t-lg" style={{height: '95%'}}></div>
                <div className="flex-1 bg-gradient-to-t from-primary-purple to-primary-purple/60 rounded-t-lg" style={{height: '100%'}}></div>
              </div>
            </div>

            {/* Floating accent elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-primary to-primary-purple rounded-2xl opacity-20 blur-xl"></div>
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-gradient-to-tr from-accent to-primary-purple rounded-2xl opacity-20 blur-xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
