import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Package, Car, Image, DollarSign } from "lucide-react";

export default function Inventory() {
  return (
    <div className="p-8 space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Inventory Management</h2>
        <p className="text-muted-foreground">
          Add and manage your vehicle inventory
        </p>
      </div>

      {/* Coming Soon Hero */}
      <Card className="bg-gradient-to-br from-primary/10 to-primary-purple/10">
        <CardHeader className="text-center pb-4">
          <div className="mx-auto mb-4">
            <div className="bg-background rounded-full p-4 inline-block">
              <Car className="h-12 w-12 text-primary" />
            </div>
          </div>
          <CardTitle className="text-2xl">Vehicle Inventory Coming Soon</CardTitle>
          <CardDescription className="text-base">
            We're building an amazing inventory management system for you
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="flex items-start gap-3">
              <div className="bg-primary/10 rounded-lg p-2">
                <Car className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold mb-1">Easy Vehicle Uploads</h4>
                <p className="text-sm text-muted-foreground">
                  Add vehicles with make, model, year, price, and specs
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="bg-primary/10 rounded-lg p-2">
                <Image className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold mb-1">Photo Galleries</h4>
                <p className="text-sm text-muted-foreground">
                  Multiple photos per vehicle with automatic optimization
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="bg-primary/10 rounded-lg p-2">
                <DollarSign className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold mb-1">Pricing Management</h4>
                <p className="text-sm text-muted-foreground">
                  Set prices, track changes, and manage special offers
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="bg-primary/10 rounded-lg p-2">
                <Package className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold mb-1">Stock Status</h4>
                <p className="text-sm text-muted-foreground">
                  Mark vehicles as available, sold, or reserved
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
          <CardTitle>What You'll Be Able To Do</CardTitle>
          <CardDescription>
            Complete inventory management at your fingertips
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            <li className="flex items-start gap-2">
              <div className="bg-primary/10 rounded-full p-1 mt-0.5">
                <div className="h-2 w-2 rounded-full bg-primary" />
              </div>
              <div>
                <p className="font-medium">Quick Add Vehicles</p>
                <p className="text-sm text-muted-foreground">Fill in vehicle details in under 2 minutes</p>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <div className="bg-primary/10 rounded-full p-1 mt-0.5">
                <div className="h-2 w-2 rounded-full bg-primary" />
              </div>
              <div>
                <p className="font-medium">Bulk Upload</p>
                <p className="text-sm text-muted-foreground">Import your entire inventory via CSV</p>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <div className="bg-primary/10 rounded-full p-1 mt-0.5">
                <div className="h-2 w-2 rounded-full bg-primary" />
              </div>
              <div>
                <p className="font-medium">Live on Your Website</p>
                <p className="text-sm text-muted-foreground">Vehicles automatically appear on your dealership site</p>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <div className="bg-primary/10 rounded-full p-1 mt-0.5">
                <div className="h-2 w-2 rounded-full bg-primary" />
              </div>
              <div>
                <p className="font-medium">Search & Filter</p>
                <p className="text-sm text-muted-foreground">Find vehicles quickly by make, model, price, or status</p>
              </div>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
