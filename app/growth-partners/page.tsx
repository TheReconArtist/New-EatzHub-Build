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
import {
  TrendingUp,
  DollarSign,
  Users,
  Target,
  Award,
  Briefcase,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react"
import Image from "next/image"

export default function GrowthPartnersPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    city: "",
    state: "",
    experience: "",
    salesBackground: "",
    restaurantConnections: "",
    whyJoin: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Growth Partner Application:", formData)
    // Handle form submission
    alert("Thank you for your interest! We'll review your application and get back to you soon.")
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/professional-business-handshake-restaurant-partner.jpg"
            alt="Growth Partners"
            fill
            className="object-cover opacity-20"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-orange-500/10 to-yellow-500/20" />
        </div>
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6 border border-primary/20">
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-semibold">Exclusive Partnership Opportunity</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance bg-gradient-to-r from-primary via-orange-500 to-yellow-600 bg-clip-text text-transparent">
              Become a Growth Partner
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-pretty">
              Join the revolution in food delivery. Earn unlimited income by helping restaurants keep more of their
              money.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="text-lg px-8"
                onClick={() => document.getElementById("application")?.scrollIntoView({ behavior: "smooth" })}
              >
                Apply Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 bg-transparent"
                onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-muted/50">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">12-18%</div>
              <div className="text-sm text-muted-foreground">Our Commission Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">20-30%</div>
              <div className="text-sm text-muted-foreground">Competitor Rates</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">$500+</div>
              <div className="text-sm text-muted-foreground">Avg. Commission Per Restaurant</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">Unlimited</div>
              <div className="text-sm text-muted-foreground">Earning Potential</div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why This Is a No-Brainer for Restaurants</h2>
            <p className="text-xl text-muted-foreground">
              Help restaurants save thousands while earning generous commissions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="border-2 border-destructive/20 bg-destructive/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-destructive">
                  <Target className="h-6 w-6" />
                  Competitors (Uber Eats, DoorDash)
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-2">
                  <div className="text-destructive mt-1">✗</div>
                  <div>
                    <div className="font-semibold">20-30% Commission</div>
                    <div className="text-sm text-muted-foreground">Restaurants lose up to $30 per $100 order</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="text-destructive mt-1">✗</div>
                  <div>
                    <div className="font-semibold">Hidden Fees</div>
                    <div className="text-sm text-muted-foreground">Marketing fees, delivery fees, processing fees</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="text-destructive mt-1">✗</div>
                  <div>
                    <div className="font-semibold">Reduced Profit Margins</div>
                    <div className="text-sm text-muted-foreground">Barely breaking even on delivery orders</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary bg-primary/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <Award className="h-6 w-6" />
                  EatzHub Advantage
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-semibold">12-18% Commission</div>
                    <div className="text-sm text-muted-foreground">Save $10-15 per $100 order vs competitors</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-semibold">Transparent Pricing</div>
                    <div className="text-sm text-muted-foreground">No hidden fees, no surprises</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-semibold">Better Profit Margins</div>
                    <div className="text-sm text-muted-foreground">Keep more money to grow their business</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 max-w-3xl mx-auto">
            <Card className="bg-gradient-to-br from-primary/10 to-orange-500/10 border-primary/20">
              <CardContent className="p-8 text-center">
                <DollarSign className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">The Math Is Simple</h3>
                <p className="text-lg text-muted-foreground mb-4">
                  A restaurant doing $10,000/month in delivery saves{" "}
                  <span className="font-bold text-primary">$1,200-1,800/month</span> by switching to EatzHub
                </p>
                <p className="text-sm text-muted-foreground">
                  That's <span className="font-bold">$14,400-21,600 per year</span> back in their pocket
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How the Growth Partner Program Works</h2>
            <p className="text-xl text-muted-foreground">
              A simple, transparent commission structure that rewards your success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>1. Connect with Restaurants</CardTitle>
                <CardDescription>
                  Use your network and sales skills to reach restaurant owners currently using Uber Eats, DoorDash, or
                  Grubhub
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>2. Present the Solution</CardTitle>
                <CardDescription>
                  Show them how much money they'll save by switching to EatzHub's lower commission rates (12-18% vs
                  20-30%)
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <DollarSign className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>3. Earn Commissions</CardTitle>
                <CardDescription>
                  Receive a generous commission for every restaurant that signs up and starts using EatzHub
                </CardDescription>
              </CardHeader>
            </Card>
          </div>

          <div className="mt-16 max-w-4xl mx-auto">
            <Card className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/20">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                  Commission Structure
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <div className="font-semibold text-lg">One-Time Sign-Up Bonus</div>
                    <div className="text-3xl font-bold text-green-600">Up to $500+</div>
                    <div className="text-sm text-muted-foreground">Per restaurant that completes onboarding</div>
                  </div>
                  <div className="space-y-2">
                    <div className="font-semibold text-lg">Recurring Commission</div>
                    <div className="text-2xl font-bold text-green-600">Earn Monthly!</div>
                    <div className="text-sm text-muted-foreground">Ongoing revenue share from your referrals</div>
                  </div>
                </div>
                <div className="pt-4 border-t">
                  <div className="text-sm text-muted-foreground mb-2">Example Earnings:</div>
                  <div className="space-y-1 text-sm">
                    <div>
                      • Sign up 5 restaurants: <span className="font-bold text-green-600">$2,500+ upfront</span>
                    </div>
                    <div>
                      • Each restaurant does $10k/month:{" "}
                      <span className="font-bold text-green-600">$750-900/month recurring</span>
                    </div>
                    <div>
                      • Annual potential:{" "}
                      <span className="font-bold text-green-600">$11,500-13,300+ per 5 restaurants</span>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t text-center">
                    <p className="text-sm font-medium text-muted-foreground">
                      Join hundreds of partners earning with EatzHub
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* What We're Looking For */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">What We're Looking For</h2>
            <p className="text-xl text-muted-foreground">
              We partner with experienced sales professionals who are passionate about helping local businesses
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card>
              <CardHeader>
                <Briefcase className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Sales Experience</CardTitle>
                <CardDescription>
                  Proven track record in B2B sales, preferably in restaurant, hospitality, or SaaS industries
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Users className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Restaurant Connections</CardTitle>
                <CardDescription>
                  Existing relationships with restaurant owners or managers, or ability to build them quickly
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Target className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Self-Motivated</CardTitle>
                <CardDescription>
                  Entrepreneurial mindset with ability to work independently and manage your own pipeline
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <TrendingUp className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Results-Driven</CardTitle>
                <CardDescription>
                  Track record of meeting or exceeding sales quotas and building long-term client relationships
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Award className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Professional Presence</CardTitle>
                <CardDescription>
                  Excellent communication skills and ability to present value propositions effectively
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CheckCircle2 className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Integrity</CardTitle>
                <CardDescription>
                  Commitment to ethical sales practices and genuinely helping restaurants succeed
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section id="application" className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Apply to Become a Growth Partner</h2>
              <p className="text-xl text-muted-foreground">
                Fill out the form below and we'll review your application within 48 hours
              </p>
            </div>

            <Card>
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Personal Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input
                          id="firstName"
                          required
                          value={formData.firstName}
                          onChange={(e) => handleChange("firstName", e.target.value)}
                          placeholder="John"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input
                          id="lastName"
                          required
                          value={formData.lastName}
                          onChange={(e) => handleChange("lastName", e.target.value)}
                          placeholder="Doe"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => handleChange("email", e.target.value)}
                          placeholder="john@example.com"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => handleChange("phone", e.target.value)}
                          placeholder="(555) 123-4567"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="city">City *</Label>
                        <Input
                          id="city"
                          required
                          value={formData.city}
                          onChange={(e) => handleChange("city", e.target.value)}
                          placeholder="San Francisco"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="state">State *</Label>
                        <Input
                          id="state"
                          required
                          value={formData.state}
                          onChange={(e) => handleChange("state", e.target.value)}
                          placeholder="CA"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Professional Background */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Professional Background</h3>
                    <div className="space-y-2">
                      <Label htmlFor="experience">Years of Sales Experience *</Label>
                      <Select value={formData.experience} onValueChange={(value) => handleChange("experience", value)}>
                        <SelectTrigger id="experience">
                          <SelectValue placeholder="Select experience level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1-2">1-2 years</SelectItem>
                          <SelectItem value="3-5">3-5 years</SelectItem>
                          <SelectItem value="6-10">6-10 years</SelectItem>
                          <SelectItem value="10+">10+ years</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="salesBackground">Sales Background & Achievements *</Label>
                      <Textarea
                        id="salesBackground"
                        required
                        value={formData.salesBackground}
                        onChange={(e) => handleChange("salesBackground", e.target.value)}
                        placeholder="Describe your sales experience, industries you've worked in, and notable achievements (e.g., exceeded quota by 150%, closed $2M in annual contracts, etc.)"
                        rows={4}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="restaurantConnections">Restaurant Industry Connections *</Label>
                      <Textarea
                        id="restaurantConnections"
                        required
                        value={formData.restaurantConnections}
                        onChange={(e) => handleChange("restaurantConnections", e.target.value)}
                        placeholder="Do you have existing relationships with restaurant owners or managers? How many restaurants could you potentially reach out to?"
                        rows={3}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="whyJoin">Why Do You Want to Join EatzHub? *</Label>
                      <Textarea
                        id="whyJoin"
                        required
                        value={formData.whyJoin}
                        onChange={(e) => handleChange("whyJoin", e.target.value)}
                        placeholder="Tell us what excites you about this opportunity and how you plan to succeed as a Growth Partner"
                        rows={4}
                      />
                    </div>
                  </div>

                  <div className="pt-4">
                    <Button type="submit" size="lg" className="w-full">
                      Submit Application
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                    <p className="text-sm text-muted-foreground text-center mt-4">
                      By submitting this form, you agree to our Terms of Service and Privacy Policy
                    </p>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
