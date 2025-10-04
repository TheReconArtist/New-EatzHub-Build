import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Star, Settings, Eye, BarChart3 } from "lucide-react"
import { MerchantStats } from "@/components/merchant/merchant-stats"
import { OrdersTable } from "@/components/merchant/orders-table"
import { MenuManagement } from "@/components/merchant/menu-management"
import { RestaurantSettings } from "@/components/merchant/restaurant-settings"

export default async function MerchantDashboard() {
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
  const { data: restaurant } = await supabase.from("restaurants").select("*").eq("owner_id", user.id).single()

  if (!restaurant) {
    redirect("/merchant/onboard")
  }

  // Get restaurant statistics
  const [{ count: totalOrders }, { data: recentOrders }, { data: menuItems }, { data: reviews }] = await Promise.all([
    supabase.from("orders").select("*", { count: "exact", head: true }).eq("restaurant_id", restaurant.id),
    supabase
      .from("orders")
      .select(`
        *,
        profiles:customer_id(full_name),
        order_items(*)
      `)
      .eq("restaurant_id", restaurant.id)
      .order("created_at", { ascending: false })
      .limit(10),
    supabase.from("menu_items").select("*, menu_categories(name)").eq("restaurant_id", restaurant.id).limit(5),
    supabase
      .from("reviews")
      .select("*")
      .eq("restaurant_id", restaurant.id)
      .order("created_at", { ascending: false })
      .limit(5),
  ])

  // Calculate revenue
  const { data: orderData } = await supabase
    .from("orders")
    .select("total_amount")
    .eq("restaurant_id", restaurant.id)
    .eq("payment_status", "paid")

  const totalRevenue = orderData?.reduce((sum, order) => sum + Number.parseFloat(order.total_amount), 0) || 0

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-card">
        <div className="container py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">{restaurant.name}</h1>
              <p className="text-muted-foreground">Restaurant Dashboard</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={restaurant.is_active ? "default" : "secondary"}>
                {restaurant.is_active ? "Active" : "Inactive"}
              </Badge>
              <Button variant="outline">
                <Eye className="h-4 w-4 mr-2" />
                View Live Page
              </Button>
              <Button variant="outline">
                <Settings className="h-4 w-4 mr-2" />
                Settings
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
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <MerchantStats
              totalOrders={totalOrders || 0}
              totalRevenue={totalRevenue}
              averageRating={restaurant.average_rating}
              totalReviews={restaurant.total_reviews}
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Orders */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Orders</CardTitle>
                  <CardDescription>Latest orders from your restaurant</CardDescription>
                </CardHeader>
                <CardContent>
                  {recentOrders && recentOrders.length > 0 ? (
                    <div className="space-y-3">
                      {recentOrders.slice(0, 5).map((order: any) => (
                        <div key={order.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">#{order.order_number}</p>
                            <p className="text-sm text-muted-foreground">{order.profiles?.full_name || "Customer"}</p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(order.created_at).toLocaleString()}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium">${Number.parseFloat(order.total_amount).toFixed(2)}</p>
                            <Badge
                              variant={
                                order.status === "pending"
                                  ? "default"
                                  : order.status === "confirmed"
                                    ? "secondary"
                                    : order.status === "preparing"
                                      ? "default"
                                      : order.status === "ready"
                                        ? "secondary"
                                        : "default"
                              }
                            >
                              {order.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-center py-4">No orders yet</p>
                  )}
                </CardContent>
              </Card>

              {/* Recent Reviews */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Reviews</CardTitle>
                  <CardDescription>What customers are saying</CardDescription>
                </CardHeader>
                <CardContent>
                  {reviews && reviews.length > 0 ? (
                    <div className="space-y-4">
                      {reviews.map((review: any) => (
                        <div key={review.id} className="p-3 border rounded-lg">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="flex items-center">
                              {Array.from({ length: 5 }, (_, i) => (
                                <Star
                                  key={i}
                                  className={`h-3 w-3 ${
                                    i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-sm font-medium">{review.user_name}</span>
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-2">{review.comment}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-center py-4">No reviews yet</p>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="orders" className="space-y-6">
            <OrdersTable orders={recentOrders || []} />
          </TabsContent>

          <TabsContent value="menu" className="space-y-6">
            <MenuManagement restaurantId={restaurant.id} menuItems={menuItems || []} />
          </TabsContent>

          <TabsContent value="reviews" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Customer Reviews</CardTitle>
                <CardDescription>Manage and respond to customer feedback</CardDescription>
              </CardHeader>
              <CardContent>
                {reviews && reviews.length > 0 ? (
                  <div className="space-y-4">
                    {reviews.map((review: any) => (
                      <div key={review.id} className="p-4 border rounded-lg">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium">{review.user_name}</span>
                              <div className="flex items-center">
                                {Array.from({ length: 5 }, (_, i) => (
                                  <Star
                                    key={i}
                                    className={`h-4 w-4 ${
                                      i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {new Date(review.created_at).toLocaleDateString()}
                            </p>
                          </div>
                          <Button variant="outline" size="sm">
                            Reply
                          </Button>
                        </div>
                        <p className="text-sm">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-center py-8">No reviews yet</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Restaurant Analytics</CardTitle>
                <CardDescription>Detailed insights about your restaurant performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <BarChart3 className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Advanced Analytics Coming Soon</h3>
                  <p className="text-muted-foreground">
                    Detailed charts, sales trends, and customer insights will be available here.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <RestaurantSettings restaurant={restaurant} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
