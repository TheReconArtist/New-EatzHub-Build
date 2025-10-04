"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Store } from "lucide-react"
import Link from "next/link"

const cuisineTypes = [
  "American",
  "Italian",
  "Chinese",
  "Mexican",
  "Indian",
  "Japanese",
  "Thai",
  "Mediterranean",
  "French",
  "Greek",
  "Korean",
  "Vietnamese",
  "Middle Eastern",
  "Pizza",
  "Burgers",
  "Seafood",
  "Vegetarian",
  "Vegan",
  "BBQ",
  "Desserts",
  "Coffee & Tea",
  "Fast Food",
  "Fine Dining",
  "Other",
]

export default function RestaurantSetup() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    cuisineType: "",
    phone: "",
    email: "",
    websiteUrl: "",
    streetAddress: "",
    city: "",
    state: "",
    postalCode: "",
    deliveryFee: "0.00",
    minimumOrderAmount: "0.00",
    estimatedDeliveryTime: "30",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    const supabase = createClient()

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) throw new Error("Not authenticated")

      const { error } = await supabase.from("restaurants").insert({
        owner_id: user.id,
        name: formData.name,
        description: formData.description,
        cuisine_type: formData.cuisineType,
        phone: formData.phone,
        email: formData.email,
        website_url: formData.websiteUrl,
        street_address: formData.streetAddress,
        city: formData.city,
        state: formData.state,
        postal_code: formData.postalCode,
        delivery_fee: Number.parseFloat(formData.deliveryFee),
        minimum_order_amount: Number.parseFloat(formData.minimumOrderAmount),
        estimated_delivery_time: Number.parseInt(formData.estimatedDeliveryTime),
      })

      if (error) throw error

      router.push("/dashboard/restaurant")
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <Link
              href="/dashboard/restaurant"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-4"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Link>

            <div className="flex items-center gap-3 mb-2">
              <Store className="h-8 w-8 text-primary" />
              <h1 className="text-3xl font-bold text-foreground">Set Up Your Restaurant</h1>
            </div>
            <p className="text-muted-foreground">
              Add your restaurant details to start accepting orders with zero commission fees.
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Restaurant Information</CardTitle>
              <CardDescription>
                Tell customers about your restaurant and set up your delivery preferences.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Basic Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Basic Information</h3>

                  <div className="space-y-2">
                    <Label htmlFor="name">Restaurant Name *</Label>
                    <Input
                      id="name"
                      placeholder="Your Restaurant Name"
                      required
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Tell customers about your restaurant..."
                      value={formData.description}
                      onChange={(e) => handleInputChange("description", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cuisineType">Cuisine Type *</Label>
                    <Select
                      value={formData.cuisineType}
                      onValueChange={(value) => handleInputChange("cuisineType", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select cuisine type" />
                      </SelectTrigger>
                      <SelectContent>
                        {cuisineTypes.map((cuisine) => (
                          <SelectItem key={cuisine} value={cuisine}>
                            {cuisine}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Contact Information</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+1 (555) 123-4567"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="restaurant@example.com"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="websiteUrl">Website (Optional)</Label>
                    <Input
                      id="websiteUrl"
                      type="url"
                      placeholder="https://yourrestaurant.com"
                      value={formData.websiteUrl}
                      onChange={(e) => handleInputChange("websiteUrl", e.target.value)}
                    />
                  </div>
                </div>

                {/* Address */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Restaurant Address</h3>

                  <div className="space-y-2">
                    <Label htmlFor="streetAddress">Street Address *</Label>
                    <Input
                      id="streetAddress"
                      placeholder="123 Main Street"
                      required
                      value={formData.streetAddress}
                      onChange={(e) => handleInputChange("streetAddress", e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city">City *</Label>
                      <Input
                        id="city"
                        placeholder="San Francisco"
                        required
                        value={formData.city}
                        onChange={(e) => handleInputChange("city", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="state">State *</Label>
                      <Input
                        id="state"
                        placeholder="CA"
                        required
                        value={formData.state}
                        onChange={(e) => handleInputChange("state", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="postalCode">Postal Code *</Label>
                      <Input
                        id="postalCode"
                        placeholder="94102"
                        required
                        value={formData.postalCode}
                        onChange={(e) => handleInputChange("postalCode", e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {/* Delivery Settings */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Delivery Settings</h3>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="deliveryFee">Delivery Fee ($)</Label>
                      <Input
                        id="deliveryFee"
                        type="number"
                        step="0.01"
                        min="0"
                        placeholder="0.00"
                        value={formData.deliveryFee}
                        onChange={(e) => handleInputChange("deliveryFee", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="minimumOrderAmount">Minimum Order ($)</Label>
                      <Input
                        id="minimumOrderAmount"
                        type="number"
                        step="0.01"
                        min="0"
                        placeholder="0.00"
                        value={formData.minimumOrderAmount}
                        onChange={(e) => handleInputChange("minimumOrderAmount", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="estimatedDeliveryTime">Delivery Time (minutes)</Label>
                      <Input
                        id="estimatedDeliveryTime"
                        type="number"
                        min="1"
                        placeholder="30"
                        value={formData.estimatedDeliveryTime}
                        onChange={(e) => handleInputChange("estimatedDeliveryTime", e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {error && (
                  <div className="p-3 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-md">
                    {error}
                  </div>
                )}

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? "Setting up restaurant..." : "Complete Setup"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
