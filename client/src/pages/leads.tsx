import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Users, Mail, Phone, MessageSquare } from "lucide-react";

export default function Leads() {
  return (
    <div className="p-8 space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Leads & CRM</h2>
        <p className="text-muted-foreground">
          Track customer inquiries and manage your sales pipeline
        </p>
      </div>

      {/* Coming Soon Hero */}
      <Card className="bg-gradient-to-br from-primary/10 to-primary-purple/10">
        <CardHeader className="text-center pb-4">
          <div className="mx-auto mb-4">
            <div className="bg-background rounded-full p-4 inline-block">
              <TrendingUp className="h-12 w-12 text-primary" />
            </div>
          </div>
          <CardTitle className="text-2xl">Customer Relationship Management</CardTitle>
          <CardDescription className="text-base">
            Your complete CRM system is coming soon
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="flex items-start gap-3">
              <div className="bg-primary/10 rounded-lg p-2">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold mb-1">Lead Tracking</h4>
                <p className="text-sm text-muted-foreground">
                  See all customer inquiries from your website in one place
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="bg-primary/10 rounded-lg p-2">
                <Mail className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold mb-1">Email Integration</h4>
                <p className="text-sm text-muted-foreground">
                  Respond to leads directly from your dashboard
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="bg-primary/10 rounded-lg p-2">
                <Phone className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold mb-1">Contact Management</h4>
                <p className="text-sm text-muted-foreground">
                  Store customer details, preferences, and history
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="bg-primary/10 rounded-lg p-2">
                <MessageSquare className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold mb-1">Follow-up Reminders</h4>
                <p className="text-sm text-muted-foreground">
                  Never miss an opportunity with automatic reminders
                </p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Badge variant="secondary" className="mb-4">Phase 2 Feature</Badge>
            <p className="text-sm text-muted-foreground">
              This feature will be available in the next update. We'll notify you when it's ready!
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Preview Card */}
      <Card>
        <CardHeader>
          <CardTitle>Coming Features</CardTitle>
          <CardDescription>
            Powerful tools to convert leads into sales
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            <li className="flex items-start gap-2">
              <div className="bg-primary/10 rounded-full p-1 mt-0.5">
                <div className="h-2 w-2 rounded-full bg-primary" />
              </div>
              <div>
                <p className="font-medium">Real-time Notifications</p>
                <p className="text-sm text-muted-foreground">Get instant alerts when customers submit inquiries</p>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <div className="bg-primary/10 rounded-full p-1 mt-0.5">
                <div className="h-2 w-2 rounded-full bg-primary" />
              </div>
              <div>
                <p className="font-medium">Lead Scoring</p>
                <p className="text-sm text-muted-foreground">Prioritize hot leads based on engagement</p>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <div className="bg-primary/10 rounded-full p-1 mt-0.5">
                <div className="h-2 w-2 rounded-full bg-primary" />
              </div>
              <div>
                <p className="font-medium">Sales Pipeline</p>
                <p className="text-sm text-muted-foreground">Track leads from inquiry to purchase</p>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <div className="bg-primary/10 rounded-full p-1 mt-0.5">
                <div className="h-2 w-2 rounded-full bg-primary" />
              </div>
              <div>
                <p className="font-medium">Analytics Dashboard</p>
                <p className="text-sm text-muted-foreground">See conversion rates and lead sources</p>
              </div>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
