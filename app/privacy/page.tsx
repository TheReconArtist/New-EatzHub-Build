import type { Metadata } from "next"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"

export const metadata: Metadata = {
  title: "Privacy Policy - EatzHub",
  description: "EatzHub Privacy Policy explaining how we collect, use, and protect your personal information.",
}

export default function PrivacyPage() {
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
              <h1 className="text-4xl font-bold text-foreground mb-4">Privacy Policy</h1>
              <p className="text-muted-foreground">Last updated: January 1, 2024</p>
            </div>

            <Card>
              <CardContent className="p-8 prose prose-slate max-w-none">
                <h2>1. Information We Collect</h2>
                <p>
                  We collect information you provide directly to us, such as when you create an account, place an order,
                  or contact us for support. This includes your name, email address, phone number, delivery address, and
                  payment information.
                </p>

                <h2>2. How We Use Your Information</h2>
                <p>
                  We use the information we collect to provide, maintain, and improve our services, process
                  transactions, send you technical notices and support messages, and communicate with you about
                  products, services, and events.
                </p>

                <h2>3. Information Sharing</h2>
                <p>
                  We share your order information with restaurants to fulfill your orders. We do not sell, trade, or
                  rent your personal information to third parties. We may share information in response to legal
                  requests or to protect our rights.
                </p>

                <h2>4. Data Security</h2>
                <p>
                  We implement appropriate security measures to protect your personal information against unauthorized
                  access, alteration, disclosure, or destruction. Payment information is processed securely through
                  encrypted connections.
                </p>

                <h2>5. Cookies and Tracking</h2>
                <p>
                  We use cookies and similar technologies to enhance your experience, analyze usage patterns, and
                  personalize content. You can control cookie settings through your browser preferences.
                </p>

                <h2>6. Data Retention</h2>
                <p>
                  We retain your personal information for as long as necessary to provide our services and fulfill the
                  purposes outlined in this policy, unless a longer retention period is required by law.
                </p>

                <h2>7. Your Rights</h2>
                <p>
                  You have the right to access, update, or delete your personal information. You can manage your account
                  settings or contact us to exercise these rights. You may also opt out of certain communications.
                </p>

                <h2>8. Children's Privacy</h2>
                <p>
                  Our services are not intended for children under 13. We do not knowingly collect personal information
                  from children under 13. If we become aware of such collection, we will delete the information
                  immediately.
                </p>

                <h2>9. International Users</h2>
                <p>
                  If you are accessing our services from outside the United States, please be aware that your
                  information may be transferred to, stored, and processed in the United States.
                </p>

                <h2>10. Changes to This Policy</h2>
                <p>
                  We may update this privacy policy from time to time. We will notify you of any material changes by
                  posting the new policy on this page and updating the "Last updated" date.
                </p>

                <h2>11. Contact Us</h2>
                <p>
                  If you have any questions about this Privacy Policy, please contact us at privacy@eatzhub.com or by
                  mail at: EatzHub Privacy Team, 123 Main Street, San Francisco, CA 94105.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
