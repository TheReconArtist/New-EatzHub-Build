import type { Metadata } from "next"
import { Check, X } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"

export const metadata: Metadata = {
  title: "Pricing - EatzHub Restaurant Partners",
  description:
    "Simple, transparent pricing for restaurants. No commission fees, no hidden costs. Just payment processing fees.",
}

export default function PricingPage() {
  const plans = [
    {
      name: "Traditional Platforms",
      price: "15-30%",
      description: "Commission per order",
      features: [
        { text: "High commission fees", included: false },
        { text: "Hidden marketing costs", included: false },
        { text: "Limited customer data", included: false },
        { text: "Complex fee structure", included: false },
        { text: "Reduced profit margins", included: false },
      ],
      popular: false,
      cta: "Why we're different",
    },
    {
      name: "EatzHub",
      price: "2.9%",
      description: "Payment processing only",
      features: [
        { text: "Zero commission fees", included: true },
        { text: "Full customer data access", included: true },
        { text: "Direct customer relationships", included: true },
        { text: "Transparent pricing", included: true },
        { text: "Maximum profit retention", included: true },
      ],
      popular: true,
      cta: "Get Started",
    },
  ]

  const additionalFeatures = [
    "Free menu management tools",
    "Real-time order tracking",
    "Customer analytics dashboard",
    "Marketing tools and promotions",
    "24/7 customer support",
    "API access for integrations",
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <Badge variant="secondary" className="mb-4">
                Pricing
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
                Simple pricing. <span className="text-primary">Maximum profits.</span>
              </h1>
              <p className="text-xl text-muted-foreground text-pretty">
                No commission fees. No hidden costs. Just transparent payment processing fees so you keep more of what
                you earn.
              </p>
            </div>

            {/* Pricing Comparison */}
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
              {plans.map((plan) => (
                <Card key={plan.name} className={`relative ${plan.popular ? "border-primary shadow-lg" : ""}`}>
                  {plan.popular && (
                    <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2">Recommended</Badge>
                  )}
                  <CardHeader className="text-center pb-4">
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <div className="mt-4">
                      <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                      <p className="text-muted-foreground mt-1">{plan.description}</p>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="space-y-3">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-center space-x-3">
                          {feature.included ? (
                            <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                          ) : (
                            <X className="h-5 w-5 text-red-500 flex-shrink-0" />
                          )}
                          <span className={feature.included ? "text-foreground" : "text-muted-foreground"}>
                            {feature.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full mt-6" variant={plan.popular ? "default" : "outline"} asChild>
                      <a href={plan.popular ? "/merchant/onboard" : "#comparison"}>{plan.cta}</a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Additional Features */}
            <Card className="max-w-4xl mx-auto">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Everything Included</CardTitle>
                <p className="text-muted-foreground">All features included with every EatzHub partnership</p>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {additionalFeatures.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-muted/50">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
            </div>
            <div className="max-w-3xl mx-auto space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">How is EatzHub free for restaurants?</h3>
                  <p className="text-muted-foreground">
                    We only charge standard payment processing fees (2.9% + 30¢) to cover credit card transactions. We
                    don't take any commission from your orders, so you keep 100% of your food sales.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">Are there any setup or monthly fees?</h3>
                  <p className="text-muted-foreground">
                    No setup fees, no monthly fees, no hidden costs. You only pay the standard payment processing fee
                    when you receive an order.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">How do you make money?</h3>
                  <p className="text-muted-foreground">
                    We earn a small portion of the payment processing fee and offer optional premium services like
                    advanced analytics and marketing tools.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
