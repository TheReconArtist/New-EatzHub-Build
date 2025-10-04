"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/layout/navbar"
import { CheckCircle2, Package, Truck, Home } from "lucide-react"

const STATUS_CONFIG = {
  PLACED: { label: "Order Placed", icon: CheckCircle2, color: "bg-blue-500" },
  CONFIRMED: { label: "Confirmed", icon: CheckCircle2, color: "bg-green-500" },
  PREPARING: { label: "Preparing", icon: Package, color: "bg-orange-500" },
  OUT_FOR_DELIVERY: { label: "Out for Delivery", icon: Truck, color: "bg-purple-500" },
  DELIVERED: { label: "Delivered", icon: Home, color: "bg-green-600" },
}

export default function OrderStatusPage() {
  const params = useParams()
  const router = useRouter()
  const orderId = params.orderId as string

  const [order, setOrder] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await fetch(`/api/orders?orderId=${orderId}`)
        const data = await res.json()
        if (data.success) {
          setOrder(data.data)
        }
      } catch (error) {
        console.error("Failed to fetch order:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchOrder()

    // Poll every 5 seconds for status updates
    const interval = setInterval(fetchOrder, 5000)
    return () => clearInterval(interval)
  }, [orderId])

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container py-12">
          <div className="max-w-2xl mx-auto">
            <div className="animate-pulse space-y-4">
              <div className="h-8 bg-muted rounded w-1/3" />
              <div className="h-64 bg-muted rounded" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container py-12">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="text-2xl font-bold mb-4">Order Not Found</h1>
            <Button onClick={() => router.push("/")}>Back to Home</Button>
          </div>
        </div>
      </div>
    )
  }

  const statusConfig = STATUS_CONFIG[order.status as keyof typeof STATUS_CONFIG]
  const StatusIcon = statusConfig.icon

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container py-12">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="text-center">
            <div
              className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${statusConfig.color} mb-4`}
            >
              <StatusIcon className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold mb-2">{statusConfig.label}</h1>
            <p className="text-muted-foreground">Order #{order.orderNumber}</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Order Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Status</span>
                <Badge>{order.status}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Restaurant</span>
                <span className="font-medium">{order.restaurantName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Delivery Address</span>
                <span className="font-medium text-right">{order.deliveryAddress}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total</span>
                <span className="font-bold">${(order.total / 100).toFixed(2)}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Order Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {order.items.map((item: any, index: number) => (
                  <div key={index} className="flex justify-between">
                    <div>
                      <p className="font-medium">
                        {item.quantity}x {item.name}
                      </p>
                      {item.options && item.options.length > 0 && (
                        <p className="text-sm text-muted-foreground">
                          {item.options.map((o: any) => o.name).join(", ")}
                        </p>
                      )}
                    </div>
                    <span className="font-medium">${((item.priceCents * item.quantity) / 100).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-4">
            <Button variant="outline" className="flex-1 bg-transparent" onClick={() => router.push("/")}>
              Back to Home
            </Button>
            <Button className="flex-1" onClick={() => router.push(`/restaurant/${order.restaurantId}`)}>
              Order Again
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
