import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { ArrowRight, CheckCircle, Sparkles } from "lucide-react";

const formSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  dealershipName: z.string().min(2, "Dealership name is required"),
});

type FormData = z.infer<typeof formSchema>;

export default function SignupSection() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      dealershipName: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    console.log("Trial signup:", data); //todo: remove mock functionality
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <section id="signup-section" className="py-16 md:py-24 lg:py-32 bg-gradient-to-br from-primary/10 to-[hsl(25_95%_55%)]/10">
        <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="h-20 w-20 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
              <CheckCircle className="h-10 w-10 text-green-600 dark:text-green-500" />
            </div>
          </div>
          <h3 className="font-heading font-bold text-3xl md:text-4xl mb-4">
            Welcome to DealerDelight!
          </h3>
          <p className="text-muted-foreground text-lg mb-6">
            Check your email for your trial access link. You'll be selling cars online in minutes!
          </p>
          <p className="text-sm text-muted-foreground">
            Need help? Contact us at support@dealerdelight.com
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="signup-section" className="py-16 md:py-24 lg:py-32 bg-gradient-to-br from-primary/10 to-[hsl(25_95%_55%)]/10">
      <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Sparkles className="h-4 w-4" />
            No Credit Card Required
          </div>
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl mb-4">
            <span className="bg-gradient-to-r from-foreground via-primary to-[hsl(25_95%_55%)] bg-clip-text text-transparent">
              Start Your 14-Day Free Trial
            </span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
            Get instant access to all features. Set up your dealership website in minutes.
          </p>
        </div>
        
        <div className="max-w-md mx-auto">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-semibold">Work Email</FormLabel>
                    <FormControl>
                      <Input 
                        type="email" 
                        placeholder="you@yourdealership.com" 
                        {...field} 
                        className="border-2 focus:border-primary h-12 text-base"
                        data-testid="input-trial-email"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="dealershipName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-semibold">Dealership Name</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Your Dealership Name" 
                        {...field} 
                        className="border-2 focus:border-primary h-12 text-base"
                        data-testid="input-trial-dealership"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button 
                type="submit" 
                className="w-full bg-[hsl(25_95%_55%)] hover:bg-[hsl(25_95%_50%)] text-white py-6 text-lg font-semibold shadow-lg border border-[hsl(25_95%_45%)]"
                disabled={isSubmitting}
                data-testid="button-start-free-trial"
              >
                {isSubmitting ? (
                  "Setting Up Your Trial..."
                ) : (
                  <>
                    Start Free Trial
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </>
                )}
              </Button>
              
              <p className="text-center text-sm text-muted-foreground">
                Full access for 14 days. No credit card required. Cancel anytime.
              </p>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
}
