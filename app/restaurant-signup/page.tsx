"use client"

import type React from "react"

import { useState } from "react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Shield, TrendingDown, Clock, Users, CheckCircle2, DollarSign, Award } from "lucide-react"

export default function RestaurantSignupPage() {
  const [formData, setFormData] = useState({
    restaurantName: "",
    ownerName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    cuisineType: "",
    currentPlatform: "",
    monthlyOrders: "",
    averageOrderValue: "",
    website: "",
    additionalInfo: "",
    agreeToTerms: false,
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container py-20">
          <Card className="max-w-2xl mx-auto text-center border-2 border-primary/20">
            <CardContent className="p-12">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-6">
                <CheckCircle2 className="h-10 w-10 text-primary" />
              </div>
              <h1 className="text-3xl font-bold mb-4">Application Received!</h1>
              <p className="text-lg text-muted-foreground mb-6">
                Thank you for your interest in partnering with EatzHub. Our team will review your application and
                contact you within 24-48 hours.
              </p>
              <div className="bg-muted/50 rounded-lg p-6 mb-6">
                <p className="text-sm text-muted-foreground mb-2">What happens next?</p>
                <ul className="text-sm space-y-2 text-left">
                  <li className="flex items-start">
                    <CheckCircle2 className="h-4 w-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    <span>Our partnership team will review your application</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-4 w-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    <span>We'll schedule a call to discuss your needs and answer questions</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-4 w-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    <span>Get onboarded and start saving on delivery fees immediately</span>
                  </li>
                </ul>
              </div>
              <Button size="lg" asChild>
                <a href="/">Return to Home</a>
              </Button>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-16 overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <div className="inline-flex items-center justify-center p-2 bg-primary/10 rounded-full mb-4">
              <Shield className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Partner With <span className="text-primary">EatzHub</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Join the platform that puts restaurants first. Keep more of your hard-earned revenue.
            </p>

            {/* Value Props */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <Card className="border-2 border-primary/20">
                <CardContent className="p-6 text-center">
                  <TrendingDown className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Save 40-60% on Fees</h3>
                  <p className="text-sm text-muted-foreground">We charge 12-18% vs competitors' 20-30%</p>
                </CardContent>
              </Card>
              <Card className="border-2 border-primary/20">
                <CardContent className="p-6 text-center">
                  <Clock className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Complete Onboarding</h3>
                  <p className="text-sm text-muted-foreground">
                    Full setup, training, and dedicated support in under 72 hours
                  </p>
                </CardContent>
              </Card>
              <Card className="border-2 border-primary/20">
                <CardContent className="p-6 text-center">
                  <Users className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Dedicated Support</h3>
                  <p className="text-sm text-muted-foreground">24/7 restaurant support team at your service</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Savings Calculator */}
          <Card className="max-w-3xl mx-auto mb-12 border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardHeader>
              <CardTitle className="text-center">See Your Potential Savings</CardTitle>
              <CardDescription className="text-center">
                Compare what you'd pay with EatzHub vs competitors
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-red-50 dark:bg-red-950/20 border-2 border-red-200 dark:border-red-900 rounded-lg p-6">
                  <div className="text-sm font-medium text-red-600 dark:text-red-400 mb-2">Competitors (20-30%)</div>
                  <div className="text-3xl font-bold text-red-600 dark:text-red-400 mb-2">$200-$300</div>
                  <div className="text-sm text-muted-foreground">Per $1,000 in orders</div>
                </div>
                <div className="bg-primary/10 border-2 border-primary/30 rounded-lg p-6">
                  <div className="text-sm font-medium text-primary mb-2">EatzHub (12-18%)</div>
                  <div className="text-3xl font-bold text-primary mb-2">$120-$180</div>
                  <div className="text-sm text-muted-foreground">Per $1,000 in orders</div>
                </div>
              </div>
              <div className="mt-6 p-4 bg-primary/10 rounded-lg text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <DollarSign className="h-5 w-5 text-primary" />
                  <span className="font-semibold text-lg">Save $80-$120 per $1,000 in orders</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  That's $960-$1,440 saved annually on just $12,000 in monthly orders!
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Application Form */}
          <Card className="max-w-3xl mx-auto border-2 border-primary/20">
            <CardHeader>
              <CardTitle>Restaurant Application</CardTitle>
              <CardDescription>
                Fill out the form below and our team will contact you within 24-48 hours
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Restaurant Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <Award className="h-5 w-5 text-primary" />
                    Restaurant Information
                  </h3>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="restaurantName">Restaurant Name *</Label>
                      <Input
                        id="restaurantName"
                        required
                        value={formData.restaurantName}
                        onChange={(e) => handleInputChange("restaurantName", e.target.value)}
                        placeholder="Your Restaurant Name"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="cuisineType">Cuisine Type *</Label>
                      <Select
                        required
                        value={formData.cuisineType}
                        onValueChange={(value) => handleInputChange("cuisineType", value)}
                      >
                        <SelectTrigger id="cuisineType">
                          <SelectValue placeholder="Select cuisine type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="italian">Italian</SelectItem>
                          <SelectItem value="chinese">Chinese</SelectItem>
                          <SelectItem value="mexican">Mexican</SelectItem>
                          <SelectItem value="japanese">Japanese</SelectItem>
                          <SelectItem value="indian">Indian</SelectItem>
                          <SelectItem value="thai">Thai</SelectItem>
                          <SelectItem value="american">American</SelectItem>
                          <SelectItem value="mediterranean">Mediterranean</SelectItem>
                          <SelectItem value="korean">Korean</SelectItem>
                          <SelectItem value="vietnamese">Vietnamese</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Restaurant Address *</Label>
                    <Input
                      id="address"
                      required
                      value={formData.address}
                      onChange={(e) => handleInputChange("address", e.target.value)}
                      placeholder="Street address"
                    />
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city">City *</Label>
                      <Input
                        id="city"
                        required
                        value={formData.city}
                        onChange={(e) => handleInputChange("city", e.target.value)}
                        placeholder="City"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="state">State *</Label>
                      <Input
                        id="state"
                        required
                        value={formData.state}
                        onChange={(e) => handleInputChange("state", e.target.value)}
                        placeholder="State"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="zipCode">ZIP Code *</Label>
                      <Input
                        id="zipCode"
                        required
                        value={formData.zipCode}
                        onChange={(e) => handleInputChange("zipCode", e.target.value)}
                        placeholder="ZIP"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="website">Website (Optional)</Label>
                    <Input
                      id="website"
                      type="url"
                      value={formData.website}
                      onChange={(e) => handleInputChange("website", e.target.value)}
                      placeholder="https://yourrestaurant.com"
                    />
                  </div>
                </div>

                {/* Owner Information */}
                <div className="space-y-4 pt-6 border-t">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    Owner/Manager Information
                  </h3>

                  <div className="space-y-2">
                    <Label htmlFor="ownerName">Full Name *</Label>
                    <Input
                      id="ownerName"
                      required
                      value={formData.ownerName}
                      onChange={(e) => handleInputChange("ownerName", e.target.value)}
                      placeholder="John Doe"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        placeholder="owner@restaurant.com"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>
                </div>

                {/* Business Details */}
                <div className="space-y-4 pt-6 border-t">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <DollarSign className="h-5 w-5 text-primary" />
                    Business Details
                  </h3>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="currentPlatform">Current Delivery Platform</Label>
                      <Select
                        value={formData.currentPlatform}
                        onValueChange={(value) => handleInputChange("currentPlatform", value)}
                      >
                        <SelectTrigger id="currentPlatform">
                          <SelectValue placeholder="Select platform" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ubereats">Uber Eats</SelectItem>
                          <SelectItem value="doordash">DoorDash</SelectItem>
                          <SelectItem value="grubhub">Grubhub</SelectItem>
                          <SelectItem value="postmates">Postmates</SelectItem>
                          <SelectItem value="multiple">Multiple Platforms</SelectItem>
                          <SelectItem value="none">None Currently</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="monthlyOrders">Monthly Delivery Orders</Label>
                      <Select
                        value={formData.monthlyOrders}
                        onValueChange={(value) => handleInputChange("monthlyOrders", value)}
                      >
                        <SelectTrigger id="monthlyOrders">
                          <SelectValue placeholder="Select range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0-50">0-50 orders</SelectItem>
                          <SelectItem value="51-100">51-100 orders</SelectItem>
                          <SelectItem value="101-250">101-250 orders</SelectItem>
                          <SelectItem value="251-500">251-500 orders</SelectItem>
                          <SelectItem value="500+">500+ orders</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="averageOrderValue">Average Order Value</Label>
                    <Select
                      value={formData.averageOrderValue}
                      onValueChange={(value) => handleInputChange("averageOrderValue", value)}
                    >
                      <SelectTrigger id="averageOrderValue">
                        <SelectValue placeholder="Select range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0-25">$0-$25</SelectItem>
                        <SelectItem value="26-50">$26-$50</SelectItem>
                        <SelectItem value="51-75">$51-$75</SelectItem>
                        <SelectItem value="76-100">$76-$100</SelectItem>
                        <SelectItem value="100+">$100+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="additionalInfo">Additional Information (Optional)</Label>
                    <Textarea
                      id="additionalInfo"
                      value={formData.additionalInfo}
                      onChange={(e) => handleInputChange("additionalInfo", e.target.value)}
                      placeholder="Tell us anything else we should know about your restaurant..."
                      rows={4}
                    />
                  </div>
                </div>

                {/* Terms and Submit */}
                <div className="space-y-4 pt-6 border-t">
                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="terms"
                      required
                      checked={formData.agreeToTerms}
                      onCheckedChange={(checked) => handleInputChange("agreeToTerms", checked as boolean)}
                    />
                    <label
                      htmlFor="terms"
                      className="text-sm text-muted-foreground leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      I agree to EatzHub's Terms of Service and Privacy Policy, and I authorize EatzHub to contact me
                      about partnership opportunities.
                    </label>
                  </div>

                  <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? "Submitting Application..." : "Submit Application"}
                  </Button>

                  <p className="text-xs text-center text-muted-foreground">
                    By submitting this form, you'll receive a response within 24-48 hours
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Trust Indicators */}
          <div className="max-w-3xl mx-auto mt-12">
            <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold text-center mb-6">Why Restaurants Trust EatzHub</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">12-18%</div>
                    <div className="text-sm text-muted-foreground">Commission Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">&lt;72hrs</div>
                    <div className="text-sm text-muted-foreground">Complete Setup</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                    <div className="text-sm text-muted-foreground">Support Available</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
