import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, X, ArrowRight, DollarSign } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "Transparent Pricing | EatzHub for Restaurants",
  description: "Simple, transparent pricing with no hidden fees. Restaurants keep 100% of order value.",
}

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
              Simple, <span className="text-primary">Transparent</span> Pricing
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-pretty">
              No hidden fees. No surprises. Just honest pricing that lets you keep 100% of your order value.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Comparison */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Competitor 1 */}
              <Card className="border-destructive/50">
                <CardHeader>
                  <CardTitle className="text-2xl">Uber Eats</CardTitle>
                  <CardDescription>Traditional commission model</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-4xl font-bold text-destructive">15-30%</div>
                  <p className="text-sm text-muted-foreground">Commission per order</p>

                  <div className="space-y-3 pt-4">
                    <div className="flex items-start gap-2">
                      <X className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
                      <span className="text-sm">15-30% commission on every order</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <X className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Marketing fees (up to 15%)</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <X className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Delivery fees passed to customers</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <X className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Processing fees (2-3%)</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <X className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Chargeback fees</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Competitor 2 */}
              <Card className="border-destructive/50">
                <CardHeader>
                  <CardTitle className="text-2xl">DoorDash</CardTitle>
                  <CardDescription>Traditional commission model</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-4xl font-bold text-destructive">15-30%</div>
                  <p className="text-sm text-muted-foreground">Commission per order</p>

                  <div className="space-y-3 pt-4">
                    <div className="flex items-start gap-2">
                      <X className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
                      <span className="text-sm">15-30% commission on every order</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <X className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Promotional fees</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <X className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Delivery fees passed to customers</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <X className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Payment processing fees</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <X className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Tablet rental fees</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* EatzHub */}
              <Card className="border-primary border-2 relative">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                    Best Value
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl text-primary">EatzHub</CardTitle>
                  <CardDescription>Zero commission model</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-4xl font-bold text-primary">0%</div>
                  <p className="text-sm text-muted-foreground">Commission per order</p>

                  <div className="space-y-3 pt-4">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm font-medium">Keep 100% of order value</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm font-medium">No marketing fees</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm font-medium">No hidden charges</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm font-medium">Free tablet & equipment</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm font-medium">24/7 dedicated support</span>
                    </div>
                  </div>

                  <Button className="w-full mt-6" size="lg" asChild>
                    <Link href="/restaurant-signup">
                      Get Started
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Everything You Need, Included</h2>
            <p className="text-xl text-muted-foreground">No extra charges for essential features</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              "Online ordering platform",
              "Mobile app presence",
              "Order management system",
              "Real-time order tracking",
              "Customer support",
              "Menu management tools",
              "Analytics dashboard",
              "Marketing materials",
              "Training & onboarding",
              "Payment processing",
              "Tablet & equipment",
              "Regular platform updates",
            ].map((feature) => (
              <Card key={feature}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="font-medium">{feature}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Savings Calculator */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Calculate Your Savings</h2>
            <p className="text-xl text-muted-foreground">See how much you could save by switching to EatzHub</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-8">
                <div className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                    <div>
                      <div className="text-sm text-muted-foreground mb-2">Monthly Delivery Sales</div>
                      <div className="text-3xl font-bold">$10,000</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-2">Competitor Commission (25%)</div>
                      <div className="text-3xl font-bold text-destructive">-$2,500</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-2">EatzHub Commission</div>
                      <div className="text-3xl font-bold text-primary">$0</div>
                    </div>
                  </div>

                  <div className="border-t pt-8">
                    <div className="bg-gradient-to-br from-primary/10 to-green-500/10 rounded-lg p-8 text-center">
                      <DollarSign className="h-12 w-12 text-primary mx-auto mb-4" />
                      <div className="text-5xl font-bold text-primary mb-2">$2,500</div>
                      <p className="text-xl font-semibold mb-2">Saved Every Month</p>
                      <p className="text-muted-foreground">
                        That's <span className="font-bold">$30,000 per year</span> back in your business
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div className="text-center p-4 bg-muted rounded-lg">
                      <div className="font-semibold mb-1">Hire 2 More Staff</div>
                      <div className="text-muted-foreground">Improve service quality</div>
                    </div>
                    <div className="text-center p-4 bg-muted rounded-lg">
                      <div className="font-semibold mb-1">Upgrade Ingredients</div>
                      <div className="text-muted-foreground">Better food quality</div>
                    </div>
                    <div className="text-center p-4 bg-muted rounded-lg">
                      <div className="font-semibold mb-1">Expand Marketing</div>
                      <div className="text-muted-foreground">Grow your customer base</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Pricing Questions</h2>
            <p className="text-xl text-muted-foreground">Common questions about our pricing model</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>How can you afford to charge 0% commission?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We add a small, transparent service fee to customer orders instead of charging restaurants. This
                  customer-funded model allows restaurants to keep 100% of their order value while we maintain a
                  sustainable platform.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Are there any setup fees or monthly charges?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  No. There are no setup fees, monthly fees, or hidden charges. You only pay for the payment processing
                  (standard credit card fees), which is the same across all platforms.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>What about payment processing fees?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Standard payment processing fees (around 2.9% + $0.30 per transaction) apply, which is industry
                  standard and the same you'd pay with any payment processor. This goes directly to the payment
                  processor, not to EatzHub.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Can I cancel anytime?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Yes. There are no long-term contracts or cancellation fees. You can pause or cancel your account at
                  any time with no penalties.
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
            <h2 className="text-4xl font-bold mb-4">Ready to Save Thousands?</h2>
            <p className="text-xl mb-8 opacity-90">Join EatzHub today and start keeping 100% of your order value</p>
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
                <Link href="/merchant/faq">View FAQ</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
