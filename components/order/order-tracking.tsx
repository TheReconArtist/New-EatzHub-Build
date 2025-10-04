"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { CheckCircle, Utensils, Truck, MapPin, Phone, MessageCircle } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

interface OrderTrackingProps {
  order: {
    id: string
    status: "placed" | "confirmed" | "preparing" | "ready" | "picked_up" | "delivered"
    restaurant: {
      name: string
      phone: string
      address: string
    }
    driver?: {
      name: string
      phone: string
      avatar?: string
      vehicle: string
      eta: string
    }
    items: Array<{
      name: string
      quantity: number
      price: number
    }>
    total: number
    estimatedDelivery: string
    placedAt: string
  }
}

export function OrderTracking({ order }: OrderTrackingProps) {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000)
    return () => clearInterval(timer)
  }, [])

  const statusSteps = [
    { key: "placed", label: "Order Placed", icon: CheckCircle },
    { key: "confirmed", label: "Confirmed", icon: CheckCircle },
    { key: "preparing", label: "Preparing", icon: Utensils },
    { key: "ready", label: "Ready for Pickup", icon: CheckCircle },
    { key: "picked_up", label: "Out for Delivery", icon: Truck },
    { key: "delivered", label: "Delivered", icon: CheckCircle },
  ]

  const currentStepIndex = statusSteps.findIndex((step) => step.key === order.status)
  const progress = ((currentStepIndex + 1) / statusSteps.length) * 100

  const getStatusColor = (status: string) => {
    switch (status) {
      case "placed":
        return "bg-blue-500"
      case "confirmed":
        return "bg-green-500"
      case "preparing":
        return "bg-orange-500"
      case "ready":
        return "bg-purple-500"
      case "picked_up":
        return "bg-blue-600"
      case "delivered":
        return "bg-green-600"
      default:
        return "bg-gray-400"
    }
  }

  return (
    <div className="space-y-6">
      {/* Order Status Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl">Order #{order.id.slice(-6)}</CardTitle>
              <p className="text-muted-foreground">
                Placed {formatDistanceToNow(new Date(order.placedAt), { addSuffix: true })}
              </p>
            </div>
            <Badge className={getStatusColor(order.status)}>
              {statusSteps.find((step) => step.key === order.status)?.label}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Order Progress</span>
                <span>{Math.round(progress)}% Complete</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
              {statusSteps.map((step, index) => {
                const isCompleted = index <= currentStepIndex
                const isCurrent = index === currentStepIndex
                const StepIcon = step.icon

                return (
                  <div key={step.key} className="flex flex-col items-center text-center">
                    <div
                      className={`
                      w-8 h-8 rounded-full flex items-center justify-center mb-2
                      ${isCompleted ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}
                      ${isCurrent ? "ring-2 ring-primary ring-offset-2" : ""}
                    `}
                    >
                      <StepIcon className="h-4 w-4" />
                    </div>
                    <span className={`text-xs ${isCompleted ? "text-foreground" : "text-muted-foreground"}`}>
                      {step.label}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Driver Info (if assigned) */}
      {order.driver && order.status === "picked_up" && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Your Driver</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={order.driver.avatar || "/placeholder.svg"} alt={order.driver.name} />
                  <AvatarFallback>
                    {order.driver.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-medium">{order.driver.name}</h4>
                  <p className="text-sm text-muted-foreground">{order.driver.vehicle}</p>
                  <p className="text-sm text-muted-foreground">ETA: {order.driver.eta}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline">
                  <Phone className="h-4 w-4 mr-2" />
                  Call
                </Button>
                <Button size="sm" variant="outline">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Message
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Restaurant Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Restaurant Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div>
              <h4 className="font-medium">{order.restaurant.name}</h4>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                <MapPin className="h-4 w-4" />
                <span>{order.restaurant.address}</span>
              </div>
            </div>
            <Button variant="outline" size="sm" className="w-full bg-transparent">
              <Phone className="h-4 w-4 mr-2" />
              Call Restaurant
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Order Items */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Order Items</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {order.items.map((item, index) => (
              <div key={index} className="flex justify-between items-center">
                <div>
                  <span className="font-medium">
                    {item.quantity}x {item.name}
                  </span>
                </div>
                <span className="text-sm">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="border-t pt-3 flex justify-between items-center font-medium">
              <span>Total</span>
              <span>${order.total.toFixed(2)}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
