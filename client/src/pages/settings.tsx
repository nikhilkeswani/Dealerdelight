import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, Building2, Shield } from "lucide-react";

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

export default function Settings() {
  const [, setLocation] = useLocation();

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

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return null;
  }

  return (
    <div className="p-8 space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Settings</h2>
        <p className="text-muted-foreground">
          Manage your account and dealership information
        </p>
      </div>

      {/* Account Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Account Information
          </CardTitle>
          <CardDescription>
            Your user account details
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium text-muted-foreground">Email Address</label>
            <p className="text-lg font-medium" data-testid="text-user-email">{data.user.email}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground">User ID</label>
            <p className="text-sm font-mono text-muted-foreground">{data.user.id}</p>
          </div>
        </CardContent>
      </Card>

      {/* Dealership Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            Dealership Information
          </CardTitle>
          <CardDescription>
            Your dealership details and website configuration
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium text-muted-foreground">Dealership Name</label>
            <p className="text-lg font-medium" data-testid="text-dealership-name">{data.dealership?.name}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground">Website URL</label>
            <code className="block bg-muted px-3 py-2 rounded-md text-sm" data-testid="text-website-url">
              {data.dealership?.slug}.dealerdelight.com
            </code>
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground">Website Template</label>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="outline" data-testid="badge-template-style">
                {data.dealership?.templateStyle === 'luxury' && 'Luxury Elite'}
                {data.dealership?.templateStyle === 'classic' && 'Classic Pro'}
                {data.dealership?.templateStyle === 'modern' && 'Modern Edge'}
                {!data.dealership?.templateStyle && 'Not Selected'}
              </Badge>
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground">Subscription Status</label>
            <div className="flex items-center gap-2 mt-1">
              <Badge 
                variant={data.dealership?.subscriptionStatus === 'trial' ? 'secondary' : 'default'}
                data-testid="badge-subscription-status"
              >
                {data.dealership?.subscriptionStatus === 'trial' ? 'Trial' : data.dealership?.subscriptionStatus}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Password & Security (Coming Soon) */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Password & Security
          </CardTitle>
          <CardDescription>
            Manage your password and security settings
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <div className="text-muted-foreground mb-4">
              <Shield className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>Password change and two-factor authentication coming soon</p>
            </div>
            <Badge variant="secondary">Phase 2 Feature</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Profile Customization (Coming Soon) */}
      <Card>
        <CardHeader>
          <CardTitle>Profile Customization</CardTitle>
          <CardDescription>
            Update your dealership name, logo, and contact information
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <div className="text-muted-foreground mb-4">
              <Building2 className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>Profile editing capabilities coming in Phase 2</p>
            </div>
            <Badge variant="secondary">Phase 2 Feature</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
