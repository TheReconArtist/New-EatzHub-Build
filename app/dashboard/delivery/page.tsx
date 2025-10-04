import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Truck, Clock, DollarSign, MapPin, Package } from "lucide-react"

export default async function DeliveryDashboard() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect("/auth/login")

  // Get user profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  if (!profile || profile.role !== "delivery_driver") {
    redirect("/auth/login")
  }

  // Get delivery stats
  const { data: deliveries } = await supabase
    .from("orders")
    .select("*")
    .eq("delivery_driver_id", user.id)
    .order("created_at", { ascending: false })

  // Get active deliveries
  const { data: activeDeliveries } = await supabase
    .from("orders")
    .select(`
      *,
      restaurants (name, address),
      profiles!orders_customer_id_fkey (full_name, address, phone)
    `)
    .eq("delivery_driver_id", user.id)
    .in("status", ["confirmed", "preparing", "ready_for_pickup", "picked_up"])
    .order("created_at", { ascending: false })

  // Calculate earnings
  const totalEarnings = deliveries?.reduce((sum, order) => sum + (order.delivery_fee || 0), 0) || 0
  const todayDeliveries =
    deliveries?.filter((order) => new Date(order.created_at).toDateString() === new Date().toDateString()).length || 0

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Driver Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back, {profile.full_name || "Driver"}!</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Today's Deliveries</p>
                  <p className="text-2xl font-bold text-gray-900">{todayDeliveries}</p>
                </div>
                <Package className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Total Deliveries</p>
                  <p className="text-2xl font-bold text-gray-900">{deliveries?.length || 0}</p>
                </div>
                <Truck className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Total Earnings</p>
                  <p className="text-2xl font-bold text-gray-900">${totalEarnings.toFixed(2)}</p>
                </div>
                <DollarSign className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Active Orders</p>
                  <p className="text-2xl font-bold text-gray-900">{activeDeliveries?.length || 0}</p>
                </div>
                <Clock className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Info */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Driver Profile</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Full Name</label>
                  <p className="text-gray-900">{profile.full_name || "Not set"}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Email</label>
                  <p className="text-gray-900">{user.email}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Phone</label>
                  <p className="text-gray-900">{profile.phone || "Not set"}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Vehicle Type</label>
                  <p className="text-gray-900">{profile.vehicle_type || "Not set"}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">License Plate</label>
                  <p className="text-gray-900">{profile.license_plate || "Not set"}</p>
                </div>
                <Button className="w-full">Edit Profile</Button>
              </CardContent>
            </Card>
          </div>

          {/* Active Deliveries */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="h-5 w-5" />
                  Active Deliveries
                </CardTitle>
                <CardDescription>Orders currently assigned to you</CardDescription>
              </CardHeader>
              <CardContent>
                {activeDeliveries && activeDeliveries.length > 0 ? (
                  <div className="space-y-4">
                    {activeDeliveries.map((order) => (
                      <div key={order.id} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h4 className="font-medium">Order #{order.id.slice(0, 8)}</h4>
                            <p className="text-sm text-gray-500">
                              ${order.total_amount} • {order.order_items?.length || 0} items
                            </p>
                          </div>
                          <Badge
                            variant={
                              order.status === "ready_for_pickup"
                                ? "default"
                                : order.status === "picked_up"
                                  ? "secondary"
                                  : order.status === "preparing"
                                    ? "outline"
                                    : "destructive"
                            }
                          >
                            {order.status.replace("_", " ")}
                          </Badge>
                        </div>

                        <div className="space-y-3">
                          {/* Pickup Location */}
                          <div className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-orange-600 rounded-full mt-2"></div>
                            <div>
                              <p className="font-medium text-sm">Pickup from</p>
                              <p className="text-sm text-gray-600">{order.restaurants?.name}</p>
                              <p className="text-xs text-gray-500 flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                {order.restaurants?.address}
                              </p>
                            </div>
                          </div>

                          {/* Delivery Location */}
                          <div className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                            <div>
                              <p className="font-medium text-sm">Deliver to</p>
                              <p className="text-sm text-gray-600">{order.profiles?.full_name}</p>
                              <p className="text-xs text-gray-500 flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                {order.profiles?.address}
                              </p>
                              <p className="text-xs text-gray-500">Phone: {order.profiles?.phone}</p>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-2 mt-4">
                          {order.status === "ready_for_pickup" && (
                            <Button size="sm" className="flex-1">
                              Mark as Picked Up
                            </Button>
                          )}
                          {order.status === "picked_up" && (
                            <Button size="sm" className="flex-1">
                              Mark as Delivered
                            </Button>
                          )}
                          <Button size="sm" variant="outline">
                            Call Customer
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Truck className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">No active deliveries</p>
                    <p className="text-sm text-gray-400 mt-2">New orders will appear here when assigned</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
