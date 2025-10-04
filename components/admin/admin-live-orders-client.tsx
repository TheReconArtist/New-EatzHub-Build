"use client"

import { useState, useEffect } from "react"
import { AdminSidebar } from "./admin-sidebar"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, User, Store } from "lucide-react"

interface LiveOrder {
  id: string
  order_number: string
  customer: { name: string; phone: string }
  restaurant: { name: string; address: string }
  status: string
  total: number
  created_at: string
  estimated_delivery: string
}

export function AdminLiveOrdersClient() {
  const [liveOrders, setLiveOrders] = useState<LiveOrder[]>([])

  useEffect(() => {
    // Fetch live orders
    fetchLiveOrders()

    // Set up WebSocket or polling for real-time updates
    const interval = setInterval(fetchLiveOrders, 5000)

    return () => clearInterval(interval)
  }, [])

  const fetchLiveOrders = async () => {
    try {
      const response = await fetch("/api/admin/live-orders")
      const data = await response.json()
      setLiveOrders(data.orders || [])
    } catch (error) {
      console.error("[v0] Error fetching live orders:", error)
    }
  }

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: "bg-yellow-500",
      confirmed: "bg-blue-500",
      preparing: "bg-purple-500",
      ready: "bg-green-500",
      picked_up: "bg-teal-500",
      in_transit: "bg-orange-500",
    }
    return colors[status] || "bg-gray-500"
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-purple-600 via-purple-500 to-blue-500">
      <AdminSidebar />

      <div className="flex-1 p-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Live Orders</h1>
            <p className="text-purple-100">Real-time order monitoring</p>
          </div>
          <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
            <div className="h-2 w-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-white font-medium">{liveOrders.length} Active Orders</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {liveOrders.length === 0 ? (
            <div className="col-span-full">
              <Card className="p-12 text-center">
                <p className="text-gray-500">No active orders at the moment</p>
              </Card>
            </div>
          ) : (
            liveOrders.map((order) => (
              <Card key={order.id} className="p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-lg">{order.order_number}</h3>
                    <Badge className={getStatusColor(order.status)}>{order.status.replace("_", " ")}</Badge>
                  </div>
                  <span className="text-2xl font-bold text-teal-600">${order.total.toFixed(2)}</span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <User className="h-4 w-4 text-gray-400 mt-1" />
                    <div className="text-sm">
                      <p className="font-medium">{order.customer.name}</p>
                      <p className="text-gray-500">{order.customer.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <Store className="h-4 w-4 text-gray-400 mt-1" />
                    <div className="text-sm">
                      <p className="font-medium">{order.restaurant.name}</p>
                      <p className="text-gray-500">{order.restaurant.address}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Clock className="h-4 w-4" />
                    <span>Est. delivery: {order.estimated_delivery}</span>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
