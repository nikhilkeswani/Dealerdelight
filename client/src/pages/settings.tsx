import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { User, Building2, Image, Save, Mail } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { insertBusinessDetailsSchema } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { FileUploader } from "@/components/FileUploader";

type UserData = {
  user: {
    id: string;
    email: string;
    dealershipId: string;
  };
  dealership: {
    id: string;
    name: string;
    slug: string;
    templateStyle: string;
    address: string | null;
    phone: string | null;
    hours: string | null;
    about: string | null;
    logoUrl: string | null;
    trialStartsAt: string;
    trialEndsAt: string;
    subscriptionStatus: string;
  } | null;
};

type BusinessDetailsFormData = z.infer<typeof insertBusinessDetailsSchema>;

const logoSchema = z.object({
  logoUrl: z.string().url("Please enter a valid URL"),
});

type LogoFormData = z.infer<typeof logoSchema>;

export default function Settings() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("business");

  const { data, isLoading, error } = useQuery<UserData>({
    queryKey: ["/api/auth/me"],
    retry: false,
  });

  useEffect(() => {
    if (error) {
      localStorage.removeItem("auth_token");
      setLocation("/login");
    }
  }, [error, setLocation]);

  const businessForm = useForm<BusinessDetailsFormData>({
    resolver: zodResolver(insertBusinessDetailsSchema),
    defaultValues: {
      address: data?.dealership?.address || "",
      phone: data?.dealership?.phone || "",
      hours: data?.dealership?.hours || "",
      about: data?.dealership?.about || "",
    },
  });

  const logoForm = useForm<LogoFormData>({
    resolver: zodResolver(logoSchema),
    defaultValues: {
      logoUrl: data?.dealership?.logoUrl || "",
    },
  });

  useEffect(() => {
    if (data?.dealership) {
      businessForm.reset({
        address: data.dealership.address || "",
        phone: data.dealership.phone || "",
        hours: data.dealership.hours || "",
        about: data.dealership.about || "",
      });
      logoForm.reset({
        logoUrl: data.dealership.logoUrl || "",
      });
    }
  }, [data, businessForm, logoForm]);

  const businessMutation = useMutation({
    mutationFn: async (values: BusinessDetailsFormData) => {
      if (!data?.dealership?.id) throw new Error("No dealership found");
      return await apiRequest("PATCH", `/api/dealerships/${data.dealership.id}/business-details`, values);
    },
    onSuccess: async () => {
      await queryClient.refetchQueries({ queryKey: ["/api/auth/me"] });
      toast({
        title: "Success",
        description: "Business details updated successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update business details",
        variant: "destructive",
      });
    },
  });

  const logoMutation = useMutation({
    mutationFn: async (values: LogoFormData) => {
      if (!data?.dealership?.id) throw new Error("No dealership found");
      return await apiRequest("PATCH", `/api/dealerships/${data.dealership.id}/logo`, values);
    },
    onSuccess: async () => {
      await queryClient.refetchQueries({ queryKey: ["/api/auth/me"] });
      toast({
        title: "Success",
        description: "Logo updated successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update logo",
        variant: "destructive",
      });
    },
  });

  const onBusinessSubmit = async (values: BusinessDetailsFormData) => {
    await businessMutation.mutateAsync(values);
  };

  const onLogoSubmit = async (values: LogoFormData) => {
    await logoMutation.mutateAsync(values);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading settings...</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return null;
  }

  return (
    <div className="p-8 space-y-6 max-w-5xl">
      <div>
        <h2 className="text-3xl font-bold mb-2">Settings</h2>
        <p className="text-muted-foreground">
          Manage your account and dealership information
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3 max-w-md">
          <TabsTrigger value="business" data-testid="tab-business">
            <Building2 className="h-4 w-4 mr-2" />
            Business
          </TabsTrigger>
          <TabsTrigger value="logo" data-testid="tab-logo">
            <Image className="h-4 w-4 mr-2" />
            Logo
          </TabsTrigger>
          <TabsTrigger value="account" data-testid="tab-account">
            <User className="h-4 w-4 mr-2" />
            Account
          </TabsTrigger>
        </TabsList>

        <TabsContent value="business" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Business Details</CardTitle>
              <CardDescription>
                Update your dealership's contact information and business hours
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...businessForm}>
                <form onSubmit={businessForm.handleSubmit(onBusinessSubmit)} className="space-y-6">
                  <FormField
                    control={businessForm.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Address</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="123 Main Street, City, State ZIP"
                            {...field}
                            data-testid="input-address"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={businessForm.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="+1 (555) 123-4567"
                            {...field}
                            data-testid="input-phone"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={businessForm.control}
                    name="hours"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Business Hours</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Mon-Fri: 9am-6pm&#10;Sat: 10am-5pm&#10;Sun: Closed"
                            {...field}
                            rows={4}
                            data-testid="input-hours"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={businessForm.control}
                    name="about"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>About Your Dealership</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Tell customers about your dealership, your history, what makes you special..."
                            {...field}
                            rows={6}
                            data-testid="input-about"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex justify-end">
                    <Button 
                      type="submit" 
                      disabled={businessMutation.isPending}
                      data-testid="button-save-business"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      {businessMutation.isPending ? "Saving..." : "Save Changes"}
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logo" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Dealership Logo</CardTitle>
              <CardDescription>
                Upload a new logo or provide a URL to an existing image
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Current Logo */}
              {data.dealership?.logoUrl && (
                <div>
                  <label className="text-sm font-medium mb-2 block">Current Logo</label>
                  <div className="flex items-center justify-center p-6 bg-muted rounded-lg">
                    <img 
                      src={data.dealership.logoUrl} 
                      alt="Current logo" 
                      className="max-h-32 object-contain"
                      data-testid="img-current-logo"
                    />
                  </div>
                </div>
              )}

              {/* File Upload Option */}
              <div>
                <label className="text-sm font-medium mb-2 block">Upload New Logo</label>
                <FileUploader
                  accept="image/*"
                  maxSize={5 * 1024 * 1024}
                  onGetUploadUrl={async () => {
                    const response = await apiRequest("POST", "/api/objects/upload");
                    const data = await response.json();
                    return data.uploadURL;
                  }}
                  onUploadComplete={async (uploadUrl) => {
                    try {
                      await apiRequest("PATCH", "/api/dealership/logo/upload", { logoUrl: uploadUrl });
                      await queryClient.refetchQueries({ queryKey: ["/api/auth/me"] });
                      toast({
                        title: "Success",
                        description: "Logo uploaded successfully",
                      });
                    } catch (error) {
                      toast({
                        title: "Error",
                        description: "Failed to save logo",
                        variant: "destructive",
                      });
                      throw error;
                    }
                  }}
                />
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">Or use URL</span>
                </div>
              </div>

              {/* URL Option */}
              <Form {...logoForm}>
                <form onSubmit={logoForm.handleSubmit(onLogoSubmit)} className="space-y-6">
                  <FormField
                    control={logoForm.control}
                    name="logoUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Logo URL</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="https://example.com/your-logo.png"
                            {...field}
                            data-testid="input-logo-url"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex justify-end">
                    <Button 
                      type="submit" 
                      disabled={logoMutation.isPending}
                      data-testid="button-save-logo"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      {logoMutation.isPending ? "Saving..." : "Save URL"}
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="account" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Account Information</CardTitle>
              <CardDescription>
                View your account details
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="text-sm font-medium text-muted-foreground flex items-center gap-2 mb-2">
                  <Mail className="h-4 w-4" />
                  Email Address
                </label>
                <p className="text-lg font-medium" data-testid="text-user-email">{data.user.email}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-muted-foreground mb-2 block">Dealership Name</label>
                <p className="text-lg font-medium" data-testid="text-dealership-name">{data.dealership?.name}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-muted-foreground mb-2 block">Website URL</label>
                <code className="block bg-muted px-3 py-2 rounded-md text-sm" data-testid="text-website-url">
                  {data.dealership?.slug}.dealerdelight.com
                </code>
              </div>

              <div>
                <label className="text-sm font-medium text-muted-foreground mb-2 block">Website Template</label>
                <Badge variant="outline" data-testid="badge-template-style">
                  {data.dealership?.templateStyle === 'luxury' && 'Luxury Elite'}
                  {data.dealership?.templateStyle === 'classic' && 'Classic Pro'}
                  {data.dealership?.templateStyle === 'modern' && 'Modern Edge'}
                  {!data.dealership?.templateStyle && 'Not Selected'}
                </Badge>
              </div>

              <div>
                <label className="text-sm font-medium text-muted-foreground mb-2 block">Subscription Status</label>
                <Badge 
                  variant={data.dealership?.subscriptionStatus === 'trial' ? 'secondary' : 'default'}
                  data-testid="badge-subscription-status"
                >
                  {data.dealership?.subscriptionStatus === 'trial' ? 'Trial' : data.dealership?.subscriptionStatus}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
