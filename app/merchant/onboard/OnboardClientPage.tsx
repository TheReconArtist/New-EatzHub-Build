"use client"

import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { CheckCircle, Upload, MapPin, Clock } from "lucide-react"
import { useState } from "react"

export default function OnboardClientPage() {
  const steps = [
    { title: "Restaurant Details", completed: false, current: true },
    { title: "Menu Upload", completed: false, current: false },
    { title: "Payment Setup", completed: false, current: false },
    { title: "Go Live", completed: false, current: false },
  ]

  const cuisineTypes = [
    "American",
    "Chinese",
    "Italian",
    "Mexican",
    "Japanese",
    "Thai",
    "Indian",
    "Mediterranean",
    "Korean",
    "Vietnamese",
    "Greek",
    "French",
    "Spanish",
    "Lebanese",
    "Turkish",
    "Ethiopian",
    "Moroccan",
    "Brazilian",
    "Peruvian",
    "Caribbean",
  ]

  const [formData, setFormData] = useState({
    restaurantName: "",
    phoneNumber: "",
    description: "",
    cuisineType: "",
    priceRange: "",
    address: "",
    deliveryTimeMin: "",
    deliveryTimeMax: "",
    deliveryFee: "",
    minimumOrder: "",
    termsAccepted: false,
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type, checked } = e.target
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission logic here
    console.log(formData)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        <section className="py-16">
          <div className="container max-w-4xl">
            <div className="text-center mb-12">
              <Badge variant="secondary" className="mb-4">
                Restaurant Onboarding
              </Badge>
              <h1 className="text-4xl font-bold text-foreground mb-4">Welcome to EatzHub</h1>
              <p className="text-muted-foreground">
                Let's get your restaurant set up to start keeping 100% of your order value
              </p>
            </div>

            {/* Progress Steps */}
            <div className="flex justify-center mb-12">
              <div className="flex items-center space-x-4">
                {steps.map((step, index) => (
                  <div key={step.title} className="flex items-center">
                    <div
                      className={`flex items-center justify-center w-8 h-8 rounded-full ${
                        step.completed
                          ? "bg-green-500 text-white"
                          : step.current
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {step.completed ? <CheckCircle className="h-4 w-4" /> : index + 1}
                    </div>
                    <span className="ml-2 text-sm font-medium">{step.title}</span>
                    {index < steps.length - 1 && <div className="w-8 h-px bg-muted mx-4" />}
                  </div>
                ))}
              </div>
            </div>

            {/* Onboarding Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="h-5 w-5 mr-2" />
                  Restaurant Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Restaurant Name *</label>
                      <Input
                        placeholder="Your restaurant name"
                        name="restaurantName"
                        value={formData.restaurantName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Phone Number *</label>
                      <Input
                        placeholder="(555) 123-4567"
                        name="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Description</label>
                    <Textarea
                      placeholder="Tell customers about your restaurant..."
                      rows={3}
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Cuisine Type *</label>
                      <Select
                        name="cuisineType"
                        value={formData.cuisineType}
                        onValueChange={(value) => setFormData({ ...formData, cuisineType: value })}
                        required
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select cuisine type" />
                        </SelectTrigger>
                        <SelectContent>
                          {cuisineTypes.map((cuisine) => (
                            <SelectItem key={cuisine} value={cuisine.toLowerCase()}>
                              {cuisine}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Price Range *</label>
                      <Select
                        name="priceRange"
                        value={formData.priceRange}
                        onValueChange={(value) => setFormData({ ...formData, priceRange: value })}
                        required
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select price range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">$ - Budget Friendly</SelectItem>
                          <SelectItem value="2">$$ - Moderate</SelectItem>
                          <SelectItem value="3">$$$ - Expensive</SelectItem>
                          <SelectItem value="4">$$$$ - Very Expensive</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Address *</label>
                    <Input
                      placeholder="123 Main Street, City, State, ZIP"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Delivery Time (Min) *</label>
                      <Input
                        type="number"
                        placeholder="20"
                        name="deliveryTimeMin"
                        value={formData.deliveryTimeMin}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Delivery Time (Max) *</label>
                      <Input
                        type="number"
                        placeholder="40"
                        name="deliveryTimeMax"
                        value={formData.deliveryTimeMax}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Delivery Fee</label>
                      <Input
                        type="number"
                        step="0.01"
                        placeholder="2.99"
                        name="deliveryFee"
                        value={formData.deliveryFee}
                        onChange={handleChange}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Minimum Order</label>
                      <Input
                        type="number"
                        step="0.01"
                        placeholder="15.00"
                        name="minimumOrder"
                        value={formData.minimumOrder}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                      Restaurant Image
                    </label>
                    <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                      <p className="text-sm text-muted-foreground mb-2">
                        Upload a high-quality image of your restaurant or signature dish
                      </p>
                      <Button variant="outline" size="sm">
                        Choose File
                      </Button>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      <Clock className="h-4 w-4 inline mr-1" />
                      Operating Hours
                    </label>
                    <div className="space-y-2">
                      {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day) => (
                        <div key={day} className="flex items-center space-x-4">
                          <div className="w-20 text-sm">{day}</div>
                          <Checkbox
                            name={day.toLowerCase()}
                            checked={formData[day.toLowerCase() as keyof typeof formData] as boolean}
                            onCheckedChange={(checked) => setFormData({ ...formData, [day.toLowerCase()]: checked })}
                          />
                          <span className="text-sm text-muted-foreground">Open</span>
                          <Input
                            className="w-24"
                            type="time"
                            defaultValue="09:00"
                            name={`${day.toLowerCase()}Open`}
                            value={formData[`${day.toLowerCase()}Open` as keyof typeof formData] as string}
                            onChange={handleChange}
                          />
                          <span className="text-sm text-muted-foreground">to</span>
                          <Input
                            className="w-24"
                            type="time"
                            defaultValue="22:00"
                            name={`${day.toLowerCase()}Close`}
                            value={formData[`${day.toLowerCase()}Close` as keyof typeof formData] as string}
                            onChange={handleChange}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="terms"
                      name="termsAccepted"
                      checked={formData.termsAccepted}
                      onCheckedChange={(checked) => setFormData({ ...formData, termsAccepted: checked })}
                    />
                    <label htmlFor="terms" className="text-sm">
                      I agree to the{" "}
                      <a href="/terms" className="text-primary hover:underline">
                        Terms of Service
                      </a>{" "}
                      and{" "}
                      <a href="/privacy" className="text-primary hover:underline">
                        Privacy Policy
                      </a>
                    </label>
                  </div>

                  <div className="flex justify-between pt-6">
                    <Button variant="outline" type="button">
                      Save Draft
                    </Button>
                    <Button type="submit">Continue to Menu Upload</Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
