import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, HelpCircle } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "FAQ | EatzHub for Restaurants",
  description: "Frequently asked questions about partnering with EatzHub",
}

export default function FAQPage() {
  const faqs = [
    {
      category: "Getting Started",
      questions: [
        {
          q: "How long does it take to get started with EatzHub?",
          a: "Most restaurants are up and running within 72 hours. Our team provides full setup, training, and support to ensure a smooth onboarding process. We handle menu digitization, tablet setup, and staff training.",
        },
        {
          q: "What do I need to sign up?",
          a: "You'll need your business license, EIN/tax ID, bank account information for payouts, and your current menu. Our team will guide you through the entire process and help with any documentation.",
        },
        {
          q: "Is there a contract or commitment period?",
          a: "No. There are no long-term contracts or commitments. You can pause or cancel your account at any time with no penalties or fees.",
        },
        {
          q: "Do you provide training for my staff?",
          a: "Yes! We provide comprehensive training for your entire team, including how to use the tablet, manage orders, handle customer issues, and optimize your menu. Training is included at no extra cost.",
        },
      ],
    },
    {
      category: "Pricing & Fees",
      questions: [
        {
          q: "How does the 0% commission model work?",
          a: "Instead of charging restaurants a commission, we add a small service fee to customer orders. This means you keep 100% of your food sales while we maintain a sustainable platform. Customers appreciate the transparency and supporting local businesses directly.",
        },
        {
          q: "Are there any hidden fees?",
          a: "No hidden fees whatsoever. The only cost you'll see is standard payment processing fees (around 2.9% + $0.30 per transaction), which is industry standard and goes directly to the payment processor, not to EatzHub.",
        },
        {
          q: "How much can I save compared to other platforms?",
          a: "Most restaurants save $1,500-$3,000 per month compared to platforms like Uber Eats and DoorDash. A restaurant doing $10,000 in monthly delivery sales saves approximately $2,500/month or $30,000/year.",
        },
        {
          q: "When do I receive my payments?",
          a: "Payments are deposited directly to your bank account within 2-3 business days of each order. You can track all payments in real-time through your dashboard.",
        },
      ],
    },
    {
      category: "Operations",
      questions: [
        {
          q: "How do I receive orders?",
          a: "Orders come through a tablet we provide (included free). You'll receive instant notifications for new orders, and you can manage everything from the tablet. Orders also sync with your existing POS system if you have one.",
        },
        {
          q: "Can I update my menu anytime?",
          a: "Yes! You have full control over your menu through the dashboard. Add items, update prices, mark items as sold out, or create special promotions anytime. Changes go live instantly.",
        },
        {
          q: "What if I need to pause orders temporarily?",
          a: "You can pause orders anytime through the tablet or dashboard. This is useful during busy periods, staff shortages, or when you need to close temporarily. Simply toggle orders back on when you're ready.",
        },
        {
          q: "How do I handle customer issues or complaints?",
          a: "Our 24/7 support team handles all customer service issues. If there's a problem with an order, customers contact us, and we work with you to resolve it. You're never left dealing with difficult situations alone.",
        },
      ],
    },
    {
      category: "Delivery & Logistics",
      questions: [
        {
          q: "Do you provide delivery drivers?",
          a: "Yes! We have a network of reliable delivery drivers ready to pick up and deliver orders. You don't need to worry about hiring or managing delivery staff.",
        },
        {
          q: "Can I use my own delivery drivers?",
          a: "If you have your own delivery team, you can use them for EatzHub orders. This gives you more control and can save on delivery costs.",
        },
        {
          q: "What's the delivery radius?",
          a: "Standard delivery radius is 5 miles from your restaurant. We can adjust this based on your preferences and location. You have full control over your delivery zone.",
        },
        {
          q: "How do you ensure food quality during delivery?",
          a: "Our drivers are trained in food safety and use insulated bags to maintain temperature. We also track delivery times and customer feedback to ensure quality standards are met.",
        },
      ],
    },
    {
      category: "Marketing & Growth",
      questions: [
        {
          q: "How will customers find my restaurant?",
          a: "Your restaurant appears in the EatzHub app and website, searchable by cuisine, location, and ratings. We also promote new restaurants, run marketing campaigns, and help you build your customer base.",
        },
        {
          q: "Can I run my own promotions?",
          a: "Yes! You can create promotions, discounts, and special offers anytime through your dashboard. You control the terms, duration, and which items are included.",
        },
        {
          q: "Do you help with marketing?",
          a: "We provide marketing support including professional food photography, social media assets, email campaigns, and featured placements in the app. Our goal is to help you grow your delivery business.",
        },
        {
          q: "How do customer reviews work?",
          a: "Customers can rate and review their orders. Positive reviews help boost your visibility in the app. We monitor reviews and help you address any concerns to maintain high ratings.",
        },
      ],
    },
    {
      category: "Support & Technology",
      questions: [
        {
          q: "What kind of support do you provide?",
          a: "We offer 24/7 phone, email, and chat support for both you and your customers. Our dedicated restaurant support team is always available to help with technical issues, order problems, or any questions.",
        },
        {
          q: "What if the tablet stops working?",
          a: "We provide immediate technical support and can send a replacement tablet if needed. You can also access orders through any web browser as a backup.",
        },
        {
          q: "Does EatzHub integrate with my POS system?",
          a: "We integrate with most major POS systems including Square, Toast, Clover, and others. Orders flow directly into your POS, eliminating double entry and reducing errors.",
        },
        {
          q: "Can I see analytics and reports?",
          a: "Yes! Your dashboard includes detailed analytics on sales, popular items, peak hours, customer demographics, and more. Use these insights to optimize your menu and operations.",
        },
      ],
    },
    {
      category: "Comparison to Competitors",
      questions: [
        {
          q: "How is EatzHub different from Uber Eats and DoorDash?",
          a: "The main difference is our 0% commission model. While competitors charge 20-30% commission plus additional fees, we charge restaurants nothing. You keep 100% of your order value, which means significantly higher profits.",
        },
        {
          q: "Can I use EatzHub alongside other platforms?",
          a: "Yes! Many restaurants use EatzHub alongside other platforms. However, once you see the savings, most restaurants make EatzHub their primary platform and reduce or eliminate other services.",
        },
        {
          q: "Will I get fewer orders on EatzHub?",
          a: "While we're growing our customer base, restaurants typically see strong order volume because customers love supporting businesses that keep more of their money. Plus, you can promote your EatzHub presence to your existing customers.",
        },
        {
          q: "What about customer reach?",
          a: "We're rapidly expanding in major cities. Our customers are loyal and order frequently because they know their money goes directly to restaurants. Quality over quantity leads to better long-term growth.",
        },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/10 to-background">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <HelpCircle className="h-16 w-16 text-primary mx-auto mb-6" />
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">Frequently Asked Questions</h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-pretty">
              Everything you need to know about partnering with EatzHub
            </p>
            <Button size="lg" asChild>
              <Link href="/restaurant-signup">
                Ready to Get Started?
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-16">
            {faqs.map((category) => (
              <div key={category.category}>
                <h2 className="text-3xl font-bold mb-8 text-primary">{category.category}</h2>
                <div className="space-y-6">
                  {category.questions.map((faq, index) => (
                    <Card key={index}>
                      <CardHeader>
                        <CardTitle className="text-xl">{faq.q}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground leading-relaxed">{faq.a}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4">Still Have Questions?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Our team is here to help you make the best decision for your restaurant
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/support">
                  Contact Support
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/restaurant-signup">Start Application</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Keep 100%?</h2>
            <p className="text-xl mb-8 opacity-90">Join hundreds of restaurants saving thousands every month</p>
            <Button size="lg" variant="secondary" asChild>
              <Link href="/restaurant-signup">
                Get Started Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
