import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Sparkles } from "lucide-react";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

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
    trialStartsAt: string;
    trialEndsAt: string;
    subscriptionStatus: string;
  } | null;
};

const templates = [
  {
    id: "luxury",
    name: "Luxury Elite",
    description: "Premium design for high-end dealerships",
    features: ["Elegant typography", "High-contrast styling", "Premium feel"],
    preview: "Dark theme with gold accents and sophisticated layout",
  },
  {
    id: "classic",
    name: "Classic Pro",
    description: "Traditional and trustworthy design",
    features: ["Professional layout", "Easy navigation", "Timeless design"],
    preview: "Clean white design with blue accents",
  },
  {
    id: "modern",
    name: "Modern Edge",
    description: "Contemporary and sleek design",
    features: ["Bold visuals", "Modern UI", "Fresh approach"],
    preview: "Vibrant colors with modern gradients",
  },
];

export default function Settings() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [selectedTemplate, setSelectedTemplate] = useState<string>("");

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

  useEffect(() => {
    if (data?.dealership) {
      setSelectedTemplate(data.dealership.templateStyle);
    }
  }, [data]);

  const updateTemplateMutation = useMutation({
    mutationFn: async (templateStyle: string) => {
      const token = localStorage.getItem("auth_token");
      const response = await fetch(`/api/dealerships/${data?.dealership?.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ templateStyle }),
      });

      if (!response.ok) {
        throw new Error("Failed to update template");
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/auth/me"] });
      toast({
        title: "Template updated!",
        description: "Your dealership website template has been changed.",
      });
    },
    onError: () => {
      toast({
        title: "Update failed",
        description: "Could not update your template. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleTemplateSelect = (templateId: string) => {
    setSelectedTemplate(templateId);
    updateTemplateMutation.mutate(templateId);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-orange-50">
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50">
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent">
                DealerDelight
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="sm"
                data-testid="button-back-to-dashboard"
                onClick={() => setLocation("/dashboard")}
              >
                Back to Dashboard
              </Button>
              <span className="text-sm text-muted-foreground" data-testid="text-user-email">
                {data.user.email}
              </span>
              <Button
                variant="outline"
                size="sm"
                data-testid="button-logout"
                onClick={async () => {
                  try {
                    const token = localStorage.getItem("auth_token");
                    await fetch("/api/auth/logout", {
                      method: "POST",
                      headers: {
                        Authorization: `Bearer ${token}`,
                      },
                    });
                  } catch (error) {
                    console.error("Logout error:", error);
                  } finally {
                    localStorage.removeItem("auth_token");
                    setLocation("/");
                  }
                }}
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Settings</h2>
          <p className="text-muted-foreground">
            Customize your dealership website template
          </p>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5" />
              Choose Your Template
            </CardTitle>
            <CardDescription>
              Select the design that best represents your dealership brand
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {templates.map((template) => (
                <Card
                  key={template.id}
                  className={`cursor-pointer transition-all ${
                    selectedTemplate === template.id
                      ? "ring-2 ring-primary border-primary"
                      : "hover-elevate"
                  }`}
                  data-testid={`card-template-${template.id}`}
                  onClick={() => handleTemplateSelect(template.id)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-lg">{template.name}</CardTitle>
                      {selectedTemplate === template.id && (
                        <Badge variant="default" className="gap-1" data-testid={`badge-selected-${template.id}`}>
                          <CheckCircle2 className="h-3 w-3" />
                          Active
                        </Badge>
                      )}
                    </div>
                    <CardDescription>{template.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="rounded-md bg-muted p-4 min-h-[100px] flex items-center justify-center text-sm text-muted-foreground text-center">
                      {template.preview}
                    </div>
                    <ul className="space-y-1">
                      {template.features.map((feature, index) => (
                        <li key={index} className="text-sm flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-green-600" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>

            {updateTemplateMutation.isPending && (
              <div className="mt-4 text-center text-sm text-muted-foreground">
                Updating template...
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Website Preview</CardTitle>
            <CardDescription>
              Your dealership website is live at:
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <code className="flex-1 bg-muted px-4 py-2 rounded-md text-sm" data-testid="text-website-url">
                {data.dealership?.slug}.dealerdelight.com
              </code>
              <Button
                variant="outline"
                data-testid="button-preview-website"
                onClick={() => {
                  window.open(`https://${data.dealership?.slug}.dealerdelight.com`, "_blank");
                }}
              >
                Open Preview
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              Note: In this demo, the preview will show a placeholder. In production, your
              actual dealership website would be live at this URL.
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
