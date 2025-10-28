import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  ExternalLink, 
  Copy, 
  CheckCircle2, 
  Circle,
  Palette,
  Package,
  TrendingUp,
  Clock,
  AlertCircle,
  Sparkles
} from "lucide-react";
import { differenceInDays, format } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const TESTING_EMAILS = ['test@dealerdelight.com'];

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

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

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
    if (data?.dealership && data?.user) {
      const now = new Date();
      const trialEnds = new Date(data.dealership.trialEndsAt);
      const isTestingEmail = TESTING_EMAILS.includes(data.user.email.toLowerCase());
      
      if (!isTestingEmail && trialEnds < now && data.dealership.subscriptionStatus === "trial") {
        setLocation("/billing");
      }
    }
  }, [data, setLocation]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return null;
  }

  const dealership = data.dealership;
  const daysRemaining = dealership 
    ? Math.max(0, differenceInDays(new Date(dealership.trialEndsAt), new Date()))
    : 0;

  const totalTrialDays = dealership
    ? Math.max(1, differenceInDays(new Date(dealership.trialEndsAt), new Date(dealership.trialStartsAt)))
    : 14;

  const trialProgress = Math.max(0, Math.min(100, ((totalTrialDays - daysRemaining) / totalTrialDays) * 100));

  // Calculate setup completion
  const hasSelectedTemplate = dealership?.templateStyle && dealership.templateStyle !== '';
  const setupTasks = [
    { id: 'account', title: 'Create account', completed: true },
    { id: 'template', title: 'Choose template', completed: hasSelectedTemplate },
    { id: 'preview', title: 'Preview website (coming soon)', completed: false },
  ];
  const completedTasks = setupTasks.filter(t => t.completed).length;
  const setupProgress = (completedTasks / setupTasks.length) * 100;

  const copyToClipboard = () => {
    if (dealership?.slug) {
      navigator.clipboard.writeText(`${dealership.slug}.dealerdelight.com`);
      toast({
        title: "Copied!",
        description: "Website URL copied to clipboard.",
      });
    }
  };

  const getTrialStatus = () => {
    if (daysRemaining > 7) return { color: "text-green-600", bgColor: "bg-green-100", variant: "default" as const };
    if (daysRemaining > 3) return { color: "text-orange-600", bgColor: "bg-orange-100", variant: "default" as const };
    return { color: "text-red-600", bgColor: "bg-red-100", variant: "destructive" as const };
  };

  const trialStatus = getTrialStatus();

  return (
    <div className="p-8 space-y-6">
      {/* Welcome Header */}
      <div>
        <h2 className="text-3xl font-bold mb-2" data-testid="text-welcome">
          Welcome back, {dealership?.name || "Dealer"}!
        </h2>
        <p className="text-muted-foreground">
          Here's everything you need to get your dealership online
        </p>
      </div>

      {/* Trial Alert */}
      {dealership && daysRemaining <= 7 && (
        <Alert variant={trialStatus.variant} data-testid="alert-trial-countdown">
          <Clock className="h-4 w-4" />
          <AlertTitle className="font-semibold">
            {daysRemaining === 0 ? "Trial Ended" : `${daysRemaining} ${daysRemaining === 1 ? "Day" : "Days"} Left in Trial`}
          </AlertTitle>
          <AlertDescription className="flex items-center justify-between">
            <span>
              {daysRemaining === 0 
                ? "Upgrade now to keep your dealership website live."
                : `Your trial ends on ${format(new Date(dealership.trialEndsAt), 'MMMM d, yyyy')}. Upgrade to continue.`
              }
            </span>
            <Button
              variant={daysRemaining <= 3 ? "default" : "outline"}
              size="sm"
              data-testid="button-upgrade"
              onClick={() => setLocation("/billing")}
            >
              Upgrade Now
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {/* Setup Progress */}
      <Card className="bg-gradient-to-br from-primary/5 to-primary-purple/5">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5" />
                Setup Progress
              </CardTitle>
              <CardDescription>
                Complete these steps to launch your dealership website
              </CardDescription>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold gradient-text-blue-purple" data-testid="text-setup-progress">
                {Math.round(setupProgress)}%
              </div>
              <div className="text-sm text-muted-foreground">Complete</div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Progress value={setupProgress} className="h-2" />
          
          <div className="space-y-3">
            {setupTasks.map((task) => (
              <div key={task.id} className="flex items-center gap-3" data-testid={`task-${task.id}`}>
                {task.completed ? (
                  <div className="rounded-full bg-primary p-1">
                    <CheckCircle2 className="h-4 w-4 text-primary-foreground" />
                  </div>
                ) : (
                  <div className="rounded-full bg-muted p-1">
                    <Circle className="h-4 w-4 text-muted-foreground" />
                  </div>
                )}
                <span className={task.completed ? "font-medium" : "text-muted-foreground"}>
                  {task.title}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Website URL Hero */}
      <Card className="border-2 border-primary/30 bg-gradient-to-br from-primary/10 to-primary-purple/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <ExternalLink className="h-6 w-6" />
            Your Website is Live!
          </CardTitle>
          <CardDescription className="text-base">
            Share this URL with your customers to showcase your dealership
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <code className="flex-1 bg-background/80 px-4 py-4 rounded-md text-xl font-semibold" data-testid="text-website-url">
              {dealership?.slug}.dealerdelight.com
            </code>
            <Button
              variant="outline"
              size="lg"
              data-testid="button-copy-url"
              onClick={copyToClipboard}
            >
              <Copy className="h-5 w-5 mr-2" />
              Copy
            </Button>
            <Button
              size="lg"
              data-testid="button-view-website"
              onClick={() => {
                window.open(`https://${dealership?.slug}.dealerdelight.com`, "_blank");
              }}
            >
              <ExternalLink className="h-5 w-5 mr-2" />
              View Site
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="hover-elevate cursor-pointer transition-all" onClick={() => setLocation("/website")} data-testid="card-customize-website">
          <CardHeader className="pb-3">
            <div className="bg-primary/10 rounded-lg p-3 w-fit mb-2">
              <Palette className="h-6 w-6 text-primary" />
            </div>
            <CardTitle className="text-lg">Customize Website</CardTitle>
            <CardDescription>
              Choose your template and branding
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" variant={hasSelectedTemplate ? "outline" : "default"} data-testid="button-customize-website">
              {hasSelectedTemplate ? "Change Template" : "Choose Template"}
            </Button>
          </CardContent>
        </Card>

        <Card className="hover-elevate cursor-pointer transition-all opacity-75" data-testid="card-add-vehicles">
          <CardHeader className="pb-3">
            <div className="bg-muted rounded-lg p-3 w-fit mb-2">
              <Package className="h-6 w-6 text-muted-foreground" />
            </div>
            <CardTitle className="text-lg flex items-center gap-2">
              Add Vehicles
              <Badge variant="secondary" className="text-xs">Soon</Badge>
            </CardTitle>
            <CardDescription>
              Upload your inventory to your website
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" variant="outline" disabled data-testid="button-add-vehicles">
              Coming in Phase 2
            </Button>
          </CardContent>
        </Card>

        <Card className="hover-elevate cursor-pointer transition-all opacity-75" data-testid="card-manage-leads">
          <CardHeader className="pb-3">
            <div className="bg-muted rounded-lg p-3 w-fit mb-2">
              <TrendingUp className="h-6 w-6 text-muted-foreground" />
            </div>
            <CardTitle className="text-lg flex items-center gap-2">
              Manage Leads
              <Badge variant="secondary" className="text-xs">Soon</Badge>
            </CardTitle>
            <CardDescription>
              Track customer inquiries and sales
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" variant="outline" disabled data-testid="button-manage-leads">
              Coming in Phase 2
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Trial Status Summary */}
      {dealership && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Trial Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Started</span>
                <span className="font-medium">{format(new Date(dealership.trialStartsAt), 'MMM d, yyyy')}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Ends</span>
                <span className="font-medium">{format(new Date(dealership.trialEndsAt), 'MMM d, yyyy')}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Days Remaining</span>
                <Badge variant={trialStatus.variant} data-testid="badge-days-remaining">
                  {daysRemaining} days
                </Badge>
              </div>
              <Progress value={trialProgress} className="h-2" />
              <div className="pt-2">
                <Button 
                  className="w-full" 
                  variant="outline" 
                  onClick={() => setLocation("/billing")}
                  data-testid="button-view-billing"
                >
                  View Billing Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
