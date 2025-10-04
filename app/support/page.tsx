import type { Metadata } from "next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { MessageCircle, Phone, Mail, Clock, Search, ShoppingCart, User, CreditCard } from "lucide-react"

export const metadata: Metadata = {
  title: "Support - EatzHub Help Center",
  description:
    "Get help with your EatzHub orders, account, and more. Contact our support team or browse our help articles.",
}

export default function SupportPage() {
  const contactMethods = [
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Chat with our support team",
      action: "Start Chat",
      available: "24/7",
    },
    {
      icon: Phone,
      title: "Phone Support",
      description: "Call us for immediate help",
      action: "1-800-EATZHUB",
      available: "Mon-Fri 8AM-8PM",
    },
    {
      icon: Mail,
      title: "Email Support",
      description: "Send us a detailed message",
      action: "support@eatzhub.com",
      available: "Response within 2 hours",
    },
  ]

  const helpTopics = [
    {
      icon: ShoppingCart,
      title: "Order Issues",
      description: "Problems with your order, refunds, or delivery",
      articles: ["Order not delivered", "Wrong items received", "Request refund", "Track my order"],
    },
    {
      icon: User,
      title: "Account Help",
      description: "Login issues, profile updates, and settings",
      articles: ["Reset password", "Update profile", "Delete account", "Notification settings"],
    },
    {
      icon: CreditCard,
      title: "Payment & Billing",
      description: "Payment methods, charges, and receipts",
      articles: ["Add payment method", "Dispute charge", "Download receipt", "Promo codes"],
    },
    {
      icon: Search,
      title: "Using EatzHub",
      description: "How to use our platform and features",
      articles: ["How to order", "Search restaurants", "Schedule delivery", "Group orders"],
    },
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
                Support Center
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
                How can we <span className="text-primary">help you?</span>
              </h1>
              <p className="text-xl text-muted-foreground text-pretty mb-8">
                Get quick answers to common questions or contact our support team for personalized help.
              </p>

              {/* Search Bar */}
              <div className="relative max-w-md mx-auto">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search help articles..." className="pl-10 h-12" />
              </div>
            </div>

            {/* Contact Methods */}
            <div className="grid md:grid-cols-3 gap-6 mb-16">
              {contactMethods.map((method) => (
                <Card key={method.title} className="text-center">
                  <CardContent className="p-6">
                    <method.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">{method.title}</h3>
                    <p className="text-muted-foreground mb-4">{method.description}</p>
                    <Button className="mb-2">{method.action}</Button>
                    <div className="flex items-center justify-center text-sm text-muted-foreground">
                      <Clock className="h-4 w-4 mr-1" />
                      {method.available}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Help Topics */}
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              {helpTopics.map((topic) => (
                <Card key={topic.title}>
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <topic.icon className="h-6 w-6 text-primary" />
                      <div>
                        <CardTitle className="text-xl">{topic.title}</CardTitle>
                        <p className="text-muted-foreground text-sm">{topic.description}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {topic.articles.map((article) => (
                        <li key={article}>
                          <Button variant="ghost" className="w-full justify-start p-2 h-auto">
                            {article}
                          </Button>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Contact Form */}
            <Card className="max-w-2xl mx-auto">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Still need help?</CardTitle>
                <p className="text-muted-foreground">Send us a message and we'll get back to you within 2 hours</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Name</label>
                    <Input placeholder="Your name" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Email</label>
                    <Input type="email" placeholder="your@email.com" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Subject</label>
                  <Input placeholder="What's this about?" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Message</label>
                  <Textarea placeholder="Describe your issue in detail..." rows={4} />
                </div>
                <Button className="w-full">Send Message</Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
