import type { Metadata } from "next"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Shield, Users, Heart, TrendingUp } from "lucide-react"

export const metadata: Metadata = {
  title: "About EatzHub - Restaurants Keep 100%",
  description:
    "Learn about EatzHub's mission to support local restaurants by eliminating commission fees and keeping 100% of order value with restaurant partners.",
}

export default function AboutPage() {
  const stats = [
    { label: "Restaurant Partners", value: "2,500+", icon: Users },
    { label: "Cities Served", value: "50+", icon: TrendingUp },
    { label: "Commission Fee", value: "12-18%", icon: Shield },
    { label: "Customer Satisfaction", value: "4.8/5", icon: Heart },
  ]

  const values = [
    {
      title: "Restaurant First",
      description:
        "We believe restaurants deserve fair treatment. Our 12-18% commission is 40-60% lower than competitors, ensuring maximum profitability for our partners.",
      icon: Shield,
    },
    {
      title: "Community Focused",
      description:
        "Supporting local businesses strengthens communities. We're committed to helping neighborhood restaurants thrive.",
      icon: Heart,
    },
    {
      title: "Technology Driven",
      description:
        "We leverage cutting-edge technology to provide seamless ordering experiences while keeping costs low for restaurants.",
      icon: TrendingUp,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/hero-restaurant-bg.jpg"
              alt="Restaurant Team"
              fill
              className="object-cover opacity-10"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background/80 to-accent/5" />
          </div>
          <div className="container relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <Badge variant="secondary" className="mb-4">
                About EatzHub
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
                Empowering restaurants with <span className="text-primary">fair delivery fees</span>
              </h1>
              <p className="text-xl text-muted-foreground text-pretty">
                EatzHub was founded on a simple belief: restaurants work hard for every dollar, and they shouldn't lose
                20-30% to delivery platforms. That's why we built a food delivery platform that charges only
                12-18%—saving restaurants 40-60% on every order.
              </p>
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
                    <stat.icon className="h-8 w-8 text-primary mx-auto mb-3" />
                    <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16">
          <div className="container">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    EatzHub was born from a conversation with Maria, a local restaurant owner who was struggling to make
                    ends meet. Despite having loyal customers and delicious food, she was losing 20-30% of every
                    delivery order to commission fees from platforms like Uber Eats and DoorDash.
                  </p>
                  <p>
                    We realized that the current food delivery model was broken. Restaurants were being forced to choose
                    between reaching customers and maintaining profitability. So we built something different—a platform
                    that charges only 12-18%, saving restaurants thousands of dollars every month.
                  </p>
                  <p>
                    Today, EatzHub serves thousands of restaurants across 50+ cities. Every partner saves 40-60% on
                    delivery fees compared to competitors, allowing them to invest in better ingredients, staff, and
                    growth. Because when restaurants succeed, communities thrive.
                  </p>
                </div>
              </div>
              <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl">
                <Image src="/happy-restaurant-owner-in-modern-kitchen-with-staf.jpg" alt="Restaurant Owner and Team" fill className="object-cover" />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl order-2 md:order-1">
                <Image src="/food-delivery-driver-handing-order-to-happy-custom.jpg" alt="EatzHub Delivery Service" fill className="object-cover" />
              </div>
              <div className="order-1 md:order-2">
                <h2 className="text-3xl font-bold text-foreground mb-6">How We're Different</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Unlike traditional delivery platforms that take 20-30% of every order, EatzHub operates on a lean,
                    technology-first model that allows us to charge only 12-18%. This isn't just a small difference—it's
                    transformational for restaurant profitability.
                  </p>
                  <p>
                    For a restaurant doing $10,000 in monthly delivery orders, switching to EatzHub saves them
                    $1,200-$1,800 every single month. That's money that can go toward hiring staff, upgrading equipment,
                    or simply keeping the lights on during tough times.
                  </p>
                  <p>
                    We also provide comprehensive onboarding with full setup, training, and dedicated support in under
                    72 hours, plus 24/7 restaurant support to ensure your success. Our Growth Partners program helps us
                    reach more restaurants, creating a win-win ecosystem where everyone benefits.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-br from-primary/10 via-background to-accent/10">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-4">Our Impact</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Every day, we're helping restaurants save money and grow their businesses
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8 mb-12">
                <Card className="border-2 border-primary/20 bg-background/80 backdrop-blur">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl font-bold text-primary mb-2">$2.5M+</div>
                    <div className="text-sm text-muted-foreground">Saved for restaurants annually</div>
                  </CardContent>
                </Card>
                <Card className="border-2 border-primary/20 bg-background/80 backdrop-blur">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl font-bold text-primary mb-2">500K+</div>
                    <div className="text-sm text-muted-foreground">Orders delivered successfully</div>
                  </CardContent>
                </Card>
                <Card className="border-2 border-primary/20 bg-background/80 backdrop-blur">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl font-bold text-primary mb-2">98%</div>
                    <div className="text-sm text-muted-foreground">Restaurant retention rate</div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-primary/20 bg-background/80 backdrop-blur">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                      <Heart className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <p className="text-lg italic text-foreground mb-2">
                        "Switching to EatzHub was the best decision we made. We're saving over $1,500 every month
                        compared to DoorDash. That's real money that goes back into our business and our team."
                      </p>
                      <p className="text-sm text-muted-foreground">— Maria Rodriguez, Owner of Casa Maria Restaurant</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 bg-muted/50">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Our Values</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Everything we do is guided by our commitment to restaurants, communities, and innovation.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {values.map((value) => (
                <Card key={value.title}>
                  <CardContent className="p-6 text-center">
                    <value.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
