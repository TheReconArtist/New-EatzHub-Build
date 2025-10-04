import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, TrendingUp, DollarSign, Shield, Users, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export const metadata = {
  title: "Why Keep 100% | EatzHub for Restaurants",
  description: "Learn about EatzHub's zero-commission model and how restaurants keep 100% of their order value",
}

export default function Why100PercentPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/happy-restaurant-owner-in-modern-kitchen-with-staf.jpg"
            alt="Happy restaurant owner"
            fill
            className="object-cover opacity-20"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-background" />
        </div>
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
              Why Restaurants Keep <span className="text-primary">100%</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-pretty">
              We believe restaurants deserve to keep every dollar they earn. Here's how our zero-commission model works
              and why it's revolutionizing food delivery.
            </p>
            <Button size="lg" asChild>
              <Link href="/restaurant-signup">
                Get Started Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* The Problem */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">The Problem with Traditional Delivery Platforms</h2>
            <p className="text-xl text-muted-foreground">
              Major delivery platforms are taking too much from restaurants
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="border-destructive/50 bg-destructive/5">
              <CardHeader>
                <CardTitle className="text-destructive">20-30% Commission</CardTitle>
                <CardDescription>
                  Uber Eats, DoorDash, and Grubhub charge restaurants up to 30% per order
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-destructive mb-2">-$30</div>
                <p className="text-sm text-muted-foreground">Lost on every $100 order</p>
              </CardContent>
            </Card>

            <Card className="border-destructive/50 bg-destructive/5">
              <CardHeader>
                <CardTitle className="text-destructive">Hidden Fees</CardTitle>
                <CardDescription>Marketing fees, delivery fees, and processing charges add up quickly</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-destructive mb-2">+5-10%</div>
                <p className="text-sm text-muted-foreground">Additional costs beyond commission</p>
              </CardContent>
            </Card>

            <Card className="border-destructive/50 bg-destructive/5">
              <CardHeader>
                <CardTitle className="text-destructive">Razor-Thin Margins</CardTitle>
                <CardDescription>Restaurants barely break even or lose money on delivery orders</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-destructive mb-2">5-10%</div>
                <p className="text-sm text-muted-foreground">Typical restaurant profit margin</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* The Solution */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">The EatzHub Solution</h2>
            <p className="text-xl text-muted-foreground">A customer-funded model that puts restaurants first</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="border-primary bg-primary/5">
              <CardHeader>
                <CardTitle className="text-2xl">How It Works</CardTitle>
                <CardDescription>Our innovative approach to food delivery</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="font-bold text-primary">1</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Customers Pay a Small Service Fee</h3>
                    <p className="text-muted-foreground">
                      Instead of charging restaurants, we add a transparent service fee to customer orders. This fee
                      covers our platform costs, payment processing, and support.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="font-bold text-primary">2</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Restaurants Keep 100% of Order Value</h3>
                    <p className="text-muted-foreground">
                      Every dollar from the food order goes directly to the restaurant. No commissions, no hidden fees,
                      no surprises.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="font-bold text-primary">3</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Everyone Wins</h3>
                    <p className="text-muted-foreground">
                      Restaurants maintain healthy profit margins, customers support local businesses directly, and we
                      build a sustainable platform that serves everyone.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Benefits for Your Restaurant</h2>
            <p className="text-xl text-muted-foreground">See the real impact of keeping 100% of your order value</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card>
              <CardHeader>
                <DollarSign className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Maximize Profits</CardTitle>
                <CardDescription>
                  Keep every dollar from food sales. A restaurant doing $10k/month in delivery saves $2,000-3,000
                  monthly.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <TrendingUp className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Grow Your Business</CardTitle>
                <CardDescription>
                  Reinvest savings into better ingredients, staff wages, marketing, or expanding your menu.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Shield className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Transparent Pricing</CardTitle>
                <CardDescription>
                  No hidden fees, no surprise charges. What you see is what you get - 100% of your order value.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Users className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Customer Loyalty</CardTitle>
                <CardDescription>
                  Customers love supporting restaurants directly. Build stronger relationships with your community.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CheckCircle2 className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Simple Setup</CardTitle>
                <CardDescription>
                  Get started in under 72 hours with full training and dedicated support from our team.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <DollarSign className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Predictable Costs</CardTitle>
                <CardDescription>
                  No commission means predictable profit margins. Plan your business with confidence.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Real Numbers */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">See the Real Savings</h2>
            <p className="text-xl text-muted-foreground">
              Compare what you'd keep with EatzHub vs traditional platforms
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="border-destructive/50">
                <CardHeader>
                  <CardTitle className="text-destructive">Traditional Platforms</CardTitle>
                  <CardDescription>Uber Eats, DoorDash, Grubhub</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Monthly Delivery Sales</div>
                    <div className="text-2xl font-bold">$10,000</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Commission (25% avg)</div>
                    <div className="text-2xl font-bold text-destructive">-$2,500</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Additional Fees (5%)</div>
                    <div className="text-2xl font-bold text-destructive">-$500</div>
                  </div>
                  <div className="pt-4 border-t">
                    <div className="text-sm text-muted-foreground mb-1">You Keep</div>
                    <div className="text-3xl font-bold text-destructive">$7,000</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-primary">
                <CardHeader>
                  <CardTitle className="text-primary">EatzHub</CardTitle>
                  <CardDescription>Zero commission model</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Monthly Delivery Sales</div>
                    <div className="text-2xl font-bold">$10,000</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Commission</div>
                    <div className="text-2xl font-bold text-primary">$0</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Hidden Fees</div>
                    <div className="text-2xl font-bold text-primary">$0</div>
                  </div>
                  <div className="pt-4 border-t">
                    <div className="text-sm text-muted-foreground mb-1">You Keep</div>
                    <div className="text-3xl font-bold text-primary">$10,000</div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="mt-8 bg-gradient-to-br from-primary/10 to-green-500/10 border-primary/20">
              <CardContent className="p-8 text-center">
                <div className="text-5xl font-bold text-primary mb-4">$3,000/month</div>
                <p className="text-xl font-semibold mb-2">Extra Profit with EatzHub</p>
                <p className="text-muted-foreground">
                  That's <span className="font-bold">$36,000 per year</span> back in your pocket
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Keep 100%?</h2>
            <p className="text-xl mb-8 opacity-90">
              Join hundreds of restaurants that have already made the switch to EatzHub
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/restaurant-signup">
                  Start Your Application
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10"
                asChild
              >
                <Link href="/merchant/pricing">View Pricing</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
