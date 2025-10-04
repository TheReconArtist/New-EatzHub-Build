import type { Metadata } from "next"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Shield, TrendingUp, Users, DollarSign, Clock, Star } from "lucide-react"

export const metadata: Metadata = {
  title: "Partner With EatzHub - Restaurants Keep 100%",
  description:
    "Join EatzHub and keep 100% of your order value. Zero commission fees, maximum profits for your restaurant.",
}

export default function MerchantPage() {
  const benefits = [
    {
      icon: Shield,
      title: "Keep 100% of Order Value",
      description: "Zero commission fees means every dollar from food sales stays with your restaurant.",
    },
    {
      icon: TrendingUp,
      title: "Increase Revenue",
      description: "Reach new customers and grow your business without sacrificing profit margins.",
    },
    {
      icon: Users,
      title: "Own Your Customers",
      description: "Access customer data and build direct relationships with your diners.",
    },
    {
      icon: Clock,
      title: "Quick Setup",
      description: "Get online in minutes with our simple onboarding process.",
    },
  ]

  const testimonials = [
    {
      name: "Maria Rodriguez",
      restaurant: "Abuela's Kitchen",
      quote:
        "EatzHub saved my restaurant. Keeping 100% of our orders means we can finally be profitable with delivery.",
      rating: 5,
    },
    {
      name: "David Chen",
      restaurant: "Golden Dragon",
      quote: "The difference is incredible. We're making 25% more profit on every delivery order since switching.",
      rating: 5,
    },
    {
      name: "Sarah Johnson",
      restaurant: "Farm Fresh Bistro",
      quote: "Finally, a platform that puts restaurants first. The customer data access is a game-changer.",
      rating: 5,
    },
  ]

  const stats = [
    { label: "Average Revenue Increase", value: "25%" },
    { label: "Setup Time", value: "< 10 min" },
    { label: "Commission Fee", value: "0%" },
    { label: "Partner Satisfaction", value: "4.9/5" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/restaurant-header-bg.jpg"
              alt="Restaurant Kitchen"
              fill
              className="object-cover opacity-10"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background/80 to-accent/5" />
          </div>
          <div className="container relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <Badge variant="secondary" className="mb-4">
                For Restaurants
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
                Keep <span className="text-primary">100% of your profits</span> with zero commission fees
              </h1>
              <p className="text-xl text-muted-foreground mb-8 text-pretty">
                Join thousands of restaurants that have switched to EatzHub and increased their delivery profits by an
                average of 25%. No commission fees, no hidden costs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild>
                  <a href="/merchant/onboard">Start Free Trial</a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="/pricing">View Pricing</a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-muted/50">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat) => (
                <Card key={stat.label} className="text-center">
                  <CardContent className="p-6">
                    <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Why Choose EatzHub?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                We built EatzHub specifically to help restaurants succeed in the delivery economy.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {benefits.map((benefit) => (
                <Card key={benefit.title}>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <benefit.icon className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                        <p className="text-muted-foreground">{benefit.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-16 bg-muted/50">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">What Restaurant Owners Say</h2>
              <p className="text-muted-foreground">Real stories from real restaurant partners</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial) => (
                <Card key={testimonial.name}>
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      {Array.from({ length: testimonial.rating }, (_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <blockquote className="text-muted-foreground mb-4">"{testimonial.quote}"</blockquote>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.restaurant}</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="container">
            <Card className="bg-primary text-primary-foreground">
              <CardContent className="p-12 text-center">
                <h2 className="text-3xl font-bold mb-4">Ready to keep 100% of your profits?</h2>
                <p className="text-primary-foreground/90 mb-8 text-lg max-w-2xl mx-auto">
                  Join EatzHub today and start earning more from every delivery order. Setup takes less than 10 minutes.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" variant="secondary">
                    <DollarSign className="mr-2 h-4 w-4" />
                    Start Free Trial
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                  >
                    Schedule Demo
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
