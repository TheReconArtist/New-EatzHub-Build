"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Spinner } from "@/components/ui/spinner"
import { MapPin, CreditCard, ShoppingBag, Tag } from "lucide-react"
import { formatPrice } from "@/lib/utils"
import { createCheckoutSession } from "@/lib/actions/checkout"
import { loadStripe } from "@stripe/stripe-js"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

export default function CheckoutPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [loading, setLoading] = useState(false)
  const [cartItems, setCartItems] = useState<any[]>([])
  const [deliveryAddress, setDeliveryAddress] = useState("")
  const [error, setError] = useState("")
  const [promoCode, setPromoCode] = useState("")
  const [promoDiscount, setPromoDiscount] = useState(0)
  const [promoError, setPromoError] = useState("")
  const [isValidatingPromo, setIsValidatingPromo] = useState(false)
  const [deliveryNotes, setDeliveryNotes] = useState("")

  useEffect(() => {
    // Load cart from localStorage
    const cart = localStorage.getItem("cart")
    if (cart) {
      setCartItems(JSON.parse(cart))
    } else {
      router.push("/")
    }

    // Check if checkout was cancelled
    if (searchParams.get("cancelled") === "true") {
      setError("Checkout was cancelled. Please try again.")
    }
  }, [router, searchParams])

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const deliveryFee = 0 // Free delivery
  const total = subtotal + deliveryFee - promoDiscount

  const handleCheckout = async () => {
    if (!deliveryAddress.trim()) {
      setError("Please enter a delivery address")
      return
    }

    setLoading(true)
    setError("")

    try {
      const result = await createCheckoutSession(cartItems, deliveryAddress, deliveryNotes)

      if (result.error) {
        setError(result.error)
        setLoading(false)
        return
      }

      // Redirect to Stripe Checkout
      const stripe = await stripePromise
      if (stripe && result.sessionId) {
        const { error: stripeError } = await stripe.redirectToCheckout({
          sessionId: result.sessionId,
        })

        if (stripeError) {
          setError(stripeError.message || "Failed to redirect to checkout")
          setLoading(false)
        }
      }
    } catch (err) {
      console.error("Checkout error:", err)
      setError("An unexpected error occurred")
      setLoading(false)
    }
  }

  const handleApplyPromo = async () => {
    if (!promoCode.trim()) return

    setIsValidatingPromo(true)
    setPromoError("")

    try {
      const response = await fetch("/api/coupon/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: promoCode, orderTotal: subtotal }),
      })

      const data = await response.json()

      if (data.valid) {
        setPromoDiscount(data.discount)
        setPromoError("")
      } else {
        setPromoError(data.message || "Invalid promo code")
        setPromoDiscount(0)
      }
    } catch (err) {
      setPromoError("Failed to validate promo code")
      setPromoDiscount(0)
    } finally {
      setIsValidatingPromo(false)
    }
  }

  if (cartItems.length === 0 && !loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container py-16 text-center">
          <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
          <p className="text-muted-foreground mb-8">Add some items to get started</p>
          <Button onClick={() => router.push("/")}>Browse Restaurants</Button>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container py-8">
        <h1 className="text-2xl font-bold mb-8">Checkout</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Delivery Details */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Delivery Address
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="address">Full Address</Label>
                    <Input
                      id="address"
                      placeholder="123 Main St, San Francisco, CA 94102"
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      disabled={loading}
                    />
                  </div>
                  <div>
                    <Label htmlFor="notes">Delivery Notes (Optional)</Label>
                    <Textarea
                      id="notes"
                      placeholder="Apartment number, gate code, special instructions..."
                      value={deliveryNotes}
                      onChange={(e) => setDeliveryNotes(e.target.value)}
                      disabled={loading}
                      rows={3}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Tag className="h-5 w-5" />
                  Promo Code
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter promo code"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                      disabled={loading || isValidatingPromo || promoDiscount > 0}
                    />
                    <Button
                      variant="outline"
                      onClick={handleApplyPromo}
                      disabled={loading || isValidatingPromo || !promoCode.trim() || promoDiscount > 0}
                    >
                      {isValidatingPromo ? "Validating..." : "Apply"}
                    </Button>
                  </div>
                  {promoError && <p className="text-sm text-destructive">{promoError}</p>}
                  {promoDiscount > 0 && (
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      {promoCode} applied - ${promoDiscount.toFixed(2)} off!
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Payment Method
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  You'll be redirected to Stripe to securely complete your payment.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span>
                        {item.quantity}x {item.name}
                      </span>
                      <span>{formatPrice(item.price * item.quantity * 100)}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal * 100)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Delivery Fee</span>
                    <span className="text-green-600">FREE</span>
                  </div>
                  {promoDiscount > 0 && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>Promo Discount</span>
                      <span>-{formatPrice(promoDiscount * 100)}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold text-lg border-t pt-2">
                    <span>Total</span>
                    <span>{formatPrice(total * 100)}</span>
                  </div>
                </div>

                {error && <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-lg">{error}</div>}

                <Button className="w-full" size="lg" onClick={handleCheckout} disabled={loading}>
                  {loading ? (
                    <>
                      <Spinner className="mr-2" />
                      Processing...
                    </>
                  ) : (
                    "Proceed to Payment"
                  )}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  100% of your payment goes directly to the restaurant
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
