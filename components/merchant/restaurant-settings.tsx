"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Save, Upload, MapPin, Clock, CreditCard } from "lucide-react"
import { createCustomerPortalSession } from "@/app/actions/stripe"
import { useTransition } from "react"
import { useToast } from "@/hooks/use-toast"

interface RestaurantSettingsProps {
  restaurant: any
}

export function RestaurantSettings({ restaurant }: RestaurantSettingsProps) {
  const [isPending, startTransition] = useTransition()
  const { toast } = useToast()

  const handleManageSubscription = () => {
    startTransition(async () => {
      try {
        await createCustomerPortalSession()
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to open subscription management. Please try again.",
          variant: "destructive",
        })
      }
    })
  }

  return (
    <div className="space-y-6">
      {/* Basic Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Restaurant Information
          </CardTitle>
          <CardDescription>Update your restaurant's basic details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Restaurant Name</label>
              <Input defaultValue={restaurant.name} />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Phone Number</label>
              <Input defaultValue={restaurant.phone} />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Description</label>
            <Textarea defaultValue={restaurant.description} rows={3} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Cuisine Type</label>
              <Select defaultValue={restaurant.cuisine_type}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="american">American</SelectItem>
                  <SelectItem value="chinese">Chinese</SelectItem>
                  <SelectItem value="italian">Italian</SelectItem>
                  <SelectItem value="mexican">Mexican</SelectItem>
                  <SelectItem value="japanese">Japanese</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Website</label>
              <Input defaultValue={restaurant.website_url} placeholder="https://..." />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Address</label>
            <Input
              defaultValue={`${restaurant.street_address}, ${restaurant.city}, ${restaurant.state} ${restaurant.postal_code}`}
            />
          </div>
        </CardContent>
      </Card>

      {/* Delivery Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Delivery Settings</CardTitle>
          <CardDescription>Configure your delivery options</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Delivery Fee</label>
              <Input type="number" step="0.01" defaultValue={restaurant.delivery_fee} />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Minimum Order</label>
              <Input type="number" step="0.01" defaultValue={restaurant.minimum_order_amount} />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Delivery Time (min)</label>
              <Input type="number" defaultValue={restaurant.estimated_delivery_time} />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium">Accept Orders</h4>
              <p className="text-sm text-muted-foreground">Enable or disable order acceptance</p>
            </div>
            <Switch defaultChecked={restaurant.is_active} />
          </div>
        </CardContent>
      </Card>

      {/* Operating Hours */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Operating Hours
          </CardTitle>
          <CardDescription>Set your restaurant's operating schedule</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day, index) => (
              <div key={day} className="flex items-center gap-4">
                <div className="w-20 text-sm font-medium">{day}</div>
                <Switch defaultChecked={true} />
                <Input className="w-24" type="time" defaultValue="09:00" />
                <span className="text-sm text-muted-foreground">to</span>
                <Input className="w-24" type="time" defaultValue="22:00" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Images */}
      <Card>
        <CardHeader>
          <CardTitle>Restaurant Images</CardTitle>
          <CardDescription>Upload images to showcase your restaurant</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Logo</label>
            <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
              <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground mb-2">Upload your restaurant logo</p>
              <Button variant="outline" size="sm">
                Choose File
              </Button>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Cover Image</label>
            <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
              <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground mb-2">Upload a cover image for your restaurant</p>
              <Button variant="outline" size="sm">
                Choose File
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Subscription Management Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Subscription & Billing
          </CardTitle>
          <CardDescription>Manage your subscription and payment methods</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium">Manage Subscription</h4>
              <p className="text-sm text-muted-foreground">
                Update payment methods, view invoices, and manage your subscription
              </p>
            </div>
            <Button variant="outline" onClick={handleManageSubscription} disabled={isPending}>
              {isPending ? "Loading..." : "Manage"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button size="lg">
          <Save className="h-4 w-4 mr-2" />
          Save Changes
        </Button>
      </div>
    </div>
  )
}
