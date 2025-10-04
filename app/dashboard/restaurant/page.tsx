import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Store, Plus, Settings, BarChart3, Star, MapPin, Phone, Mail } from "lucide-react"
import Link from "next/link"
import { MerchantStats } from "@/components/merchant/merchant-stats"
import { OrdersTable } from "@/components/merchant/orders-table"

export default async function RestaurantDashboard() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) {
    redirect("/auth/login")
  }

  // Get user profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  if (!profile || profile.user_type !== "restaurant_owner") {
    redirect("/")
  }

  // Get restaurant data
  const { data: restaurants } = await supabase.from("restaurants").select("*").eq("owner_id", user.id)

  const restaurant = restaurants?.[0]

  // Get recent orders if restaurant exists
  let recentOrders = []
  let allOrders = []
  let orderStats = { total: 0, pending: 0, revenue: 0 }

  if (restaurant) {
    // Get recent orders for overview
    const { data: orders } = await supabase
      .from("orders")
      .select(`
        *,
        profiles:customer_id(full_name),
        customer_addresses(street_address, city)
      `)
      .eq("restaurant_id", restaurant.id)
      .order("created_at", { ascending: false })
      .limit(5)

    recentOrders = orders || []

    // Get all orders for the orders table
    const { data: allOrdersData } = await supabase
      .from("orders")
      .select(`
        *,
        profiles:customer_id(full_name),
        order_items(
          *,
          menu_items(name)
        )
      `)
      .eq("restaurant_id", restaurant.id)
      .order("created_at", { ascending: false })

    allOrders = allOrdersData || []

    // Get order statistics
    const { data: stats } = await supabase
      .from("orders")
      .select("status, total_amount")
      .eq("restaurant_id", restaurant.id)

    if (stats) {
      orderStats = {
        total: stats.length,
        pending: stats.filter((o) => o.status === "pending").length,
        revenue: stats.reduce((sum, o) => sum + Number.parseFloat(o.total_amount), 0),
      }
    }
  }

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container py-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-8">
              <Store className="h-16 w-16 text-primary mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-foreground mb-2">Welcome to EatzHub</h1>
              <p className="text-muted-foreground">
                Let's get your restaurant set up so you can start receiving orders with zero commission fees.
              </p>
            </div>

            <Card className="text-left">
              <CardHeader>
                <CardTitle>Set Up Your Restaurant</CardTitle>
                <CardDescription>
                  Add your restaurant details to start accepting orders from hungry customers.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <Link href="/dashboard/restaurant/setup">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Restaurant Details
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-card">
        <div className="container py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Store className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">{restaurant.name}</h1>
                <p className="text-muted-foreground">{restaurant.cuisine_type}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={restaurant.is_active ? "default" : "secondary"}>
                {restaurant.is_active ? "Active" : "Inactive"}
              </Badge>
              <Button variant="outline" asChild>
                <Link href="/dashboard/restaurant/settings">
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="menu">Menu</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <MerchantStats
              totalOrders={orderStats.total}
              totalRevenue={orderStats.revenue}
              averageRating={restaurant.average_rating || 0}
              totalReviews={restaurant.total_reviews || 0}
            />

            {/* Restaurant Info */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Restaurant Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Address</p>
                      <p className="text-sm text-muted-foreground">
                        {restaurant.street_address}, {restaurant.city}, {restaurant.state}
                      </p>
                    </div>
                  </div>

                  {restaurant.phone && (
                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="font-medium">Phone</p>
                        <p className="text-sm text-muted-foreground">{restaurant.phone}</p>
                      </div>
                    </div>
                  )}

                  {restaurant.email && (
                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="font-medium">Email</p>
                        <p className="text-sm text-muted-foreground">{restaurant.email}</p>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-3">
                    <Star className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Rating</p>
                      <p className="text-sm text-muted-foreground">
                        {(restaurant.average_rating || 0).toFixed(1)} stars ({restaurant.total_reviews || 0} reviews)
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Orders</CardTitle>
                </CardHeader>
                <CardContent>
                  {recentOrders.length > 0 ? (
                    <div className="space-y-3">
                      {recentOrders.map((order: any) => (
                        <div key={order.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">#{order.order_number}</p>
                            <p className="text-sm text-muted-foreground">{order.profiles?.full_name || "Customer"}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium">${Number.parseFloat(order.total_amount).toFixed(2)}</p>
                            <Badge variant={order.status === "pending" ? "default" : "secondary"}>{order.status}</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-center py-4">No orders yet</p>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="orders">
            <OrdersTable orders={allOrders} />
          </TabsContent>

          <TabsContent value="menu">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Menu Management</CardTitle>
                  <CardDescription>Manage your restaurant's menu items</CardDescription>
                </div>
                <Button asChild>
                  <Link href="/dashboard/restaurant/menu">
                    <Plus className="h-4 w-4 mr-2" />
                    Manage Menu
                  </Link>
                </Button>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Store className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Set up your menu to start receiving orders</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Order Trends</CardTitle>
                    <CardDescription>Orders over the last 30 days</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8">
                      <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">Chart visualization coming soon</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Revenue Analytics</CardTitle>
                    <CardDescription>Revenue breakdown and trends</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">This Month</span>
                        <span className="text-sm font-bold">${orderStats.revenue.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Average Order Value</span>
                        <span className="text-sm font-bold">
                          ${orderStats.total > 0 ? (orderStats.revenue / orderStats.total).toFixed(2) : "0.00"}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Total Orders</span>
                        <span className="text-sm font-bold">{orderStats.total}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Performance Insights</CardTitle>
                  <CardDescription>Key metrics and recommendations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <h4 className="font-medium text-green-800">Great Job!</h4>
                      <p className="text-sm text-green-700">
                        You're keeping 100% of your revenue with EatzHub's zero-commission model.
                      </p>
                    </div>

                    {orderStats.total === 0 && (
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="font-medium text-blue-800">Get Started</h4>
                        <p className="text-sm text-blue-700">
                          Complete your menu setup to start receiving orders from customers.
                        </p>
                      </div>
                    )}

                    {restaurant.average_rating < 4.0 && restaurant.total_reviews > 0 && (
                      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <h4 className="font-medium text-yellow-800">Improve Rating</h4>
                        <p className="text-sm text-yellow-700">
                          Focus on food quality and service to improve your {restaurant.average_rating.toFixed(1)} star
                          rating.
                        </p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
