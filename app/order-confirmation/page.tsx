"use client"

import { CheckCircle, Clock, MapPin } from "lucide-react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"

export default function OrderConfirmationPage() {
  const searchParams = useSearchParams()
  const [orderNumber, setOrderNumber] = useState("")
  const estimatedTime = "25-35 minutes"

  useEffect(() => {
    localStorage.removeItem("cart")

    const orderId = searchParams.get("order_id")
    if (orderId) {
      setOrderNumber(`EH-${orderId.slice(0, 9).toUpperCase()}`)
    } else {
      setOrderNumber("EH-" + Math.random().toString(36).substr(2, 9).toUpperCase())
    }
  }, [searchParams])

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container py-16">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <div className="flex justify-center">
              <CheckCircle className="h-16 w-16 text-green-500" />
            </div>
            <h1 className="text-3xl font-bold text-foreground">Order Confirmed!</h1>
            <p className="text-lg text-muted-foreground">
              Thank you for your order. We've received it and the restaurant is preparing your food.
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Order Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="font-medium">Order Number</span>
                <span className="font-mono text-primary">{orderNumber}</span>
              </div>

              <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                <Clock className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">Estimated Delivery Time</p>
                  <p className="text-sm text-muted-foreground">{estimatedTime}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                <MapPin className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">Delivery Address</p>
                  <p className="text-sm text-muted-foreground">123 Main St, San Francisco, CA 94102</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <p className="text-muted-foreground">
              You'll receive SMS updates about your order status. You can also track your order in real-time.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild>
                <Link href="/orders">Track Order</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/">Continue Shopping</Link>
              </Button>
            </div>
          </div>

          <div className="text-center p-6 bg-primary/5 rounded-lg">
            <p className="text-sm text-muted-foreground">
              <strong>Remember:</strong> 100% of your order value goes directly to the restaurant. Thank you for
              supporting local businesses!
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
