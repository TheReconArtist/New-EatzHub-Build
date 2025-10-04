import type { Metadata } from "next"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"

export const metadata: Metadata = {
  title: "Terms of Service - EatzHub",
  description: "EatzHub Terms of Service and user agreement for customers and restaurant partners.",
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        <section className="py-16">
          <div className="container max-w-4xl">
            <div className="text-center mb-12">
              <Badge variant="secondary" className="mb-4">
                Legal
              </Badge>
              <h1 className="text-4xl font-bold text-foreground mb-4">Terms of Service</h1>
              <p className="text-muted-foreground">Last updated: January 1, 2024</p>
            </div>

            <Card>
              <CardContent className="p-8 prose prose-slate max-w-none">
                <h2>1. Acceptance of Terms</h2>
                <p>
                  By accessing and using EatzHub's services, you accept and agree to be bound by the terms and provision
                  of this agreement. If you do not agree to abide by the above, please do not use this service.
                </p>

                <h2>2. Description of Service</h2>
                <p>
                  EatzHub is a food delivery platform that connects customers with local restaurants. We facilitate
                  orders and payments while ensuring restaurants keep 100% of their order value through our
                  zero-commission model.
                </p>

                <h2>3. User Accounts</h2>
                <p>
                  To use certain features of our service, you must register for an account. You are responsible for
                  maintaining the confidentiality of your account information and for all activities that occur under
                  your account.
                </p>

                <h2>4. Orders and Payments</h2>
                <p>
                  When you place an order through EatzHub, you enter into a contract directly with the restaurant.
                  EatzHub processes payments on behalf of restaurants and charges only standard payment processing fees.
                </p>

                <h2>5. Restaurant Partners</h2>
                <p>
                  Restaurants using EatzHub agree to provide accurate menu information, honor orders placed through the
                  platform, and maintain food safety standards. EatzHub does not charge commission fees to restaurant
                  partners.
                </p>

                <h2>6. Cancellations and Refunds</h2>
                <p>
                  Order cancellations and refunds are handled according to individual restaurant policies. EatzHub will
                  facilitate refunds when appropriate and may issue credits for service issues.
                </p>

                <h2>7. Prohibited Uses</h2>
                <p>
                  You may not use our service for any unlawful purpose or to solicit others to perform unlawful acts.
                  You may not violate any local, state, national, or international law or regulation.
                </p>

                <h2>8. Privacy Policy</h2>
                <p>
                  Your privacy is important to us. Please review our Privacy Policy, which also governs your use of the
                  service, to understand our practices.
                </p>

                <h2>9. Limitation of Liability</h2>
                <p>
                  EatzHub shall not be liable for any indirect, incidental, special, consequential, or punitive damages,
                  including without limitation, loss of profits, data, use, goodwill, or other intangible losses.
                </p>

                <h2>10. Changes to Terms</h2>
                <p>
                  We reserve the right to modify these terms at any time. We will notify users of any material changes
                  via email or through our platform.
                </p>

                <h2>11. Contact Information</h2>
                <p>If you have any questions about these Terms of Service, please contact us at legal@eatzhub.com.</p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
