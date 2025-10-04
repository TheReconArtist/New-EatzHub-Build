import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, Star, ShoppingBag } from "lucide-react"

export default async function CustomerDashboard() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect("/auth/login")

  // Get user profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  if (!profile || profile.role !== "customer") {
    redirect("/auth/login")
  }

  // Get recent orders
  const { data: orders } = await supabase
    .from("orders")
    .select(`
      *,
      restaurants (name, image_url),
      order_items (
        quantity,
        price,
        menu_items (name)
      )
    `)
    .eq("customer_id", user.id)
    .order("created_at", { ascending: false })
    .limit(5)

  // Get favorite restaurants
  const { data: favorites } = await supabase
    .from("restaurant_favorites")
    .select(`
      restaurants (
        id,
        name,
        image_url,
        cuisine_type,
        rating,
        delivery_time
      )
    `)
    .eq("customer_id", user.id)
    .limit(4)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, {profile.full_name || "Customer"}!</h1>
          <p className="text-gray-600 mt-2">Manage your orders and discover new restaurants</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Info */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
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
                  <label className="text-sm font-medium text-gray-500">Default Address</label>
                  <p className="text-gray-900 flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    {profile.address || "Not set"}
                  </p>
                </div>
                <Button className="w-full">Edit Profile</Button>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Your Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">{orders?.length || 0}</div>
                    <div className="text-sm text-gray-500">Total Orders</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">{favorites?.length || 0}</div>
                    <div className="text-sm text-gray-500">Favorites</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Recent Orders */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5" />
                  Recent Orders
                </CardTitle>
                <CardDescription>Your latest food orders</CardDescription>
              </CardHeader>
              <CardContent>
                {orders && orders.length > 0 ? (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-4">
                          <img
                            src={order.restaurants?.image_url || "/placeholder.svg?height=50&width=50"}
                            alt={order.restaurants?.name}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                          <div>
                            <h4 className="font-medium">{order.restaurants?.name}</h4>
                            <p className="text-sm text-gray-500">
                              {order.order_items?.length} items • ${order.total_amount}
                            </p>
                            <p className="text-xs text-gray-400">{new Date(order.created_at).toLocaleDateString()}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge
                            variant={
                              order.status === "delivered"
                                ? "default"
                                : order.status === "preparing"
                                  ? "secondary"
                                  : order.status === "on_the_way"
                                    ? "outline"
                                    : "destructive"
                            }
                          >
                            {order.status.replace("_", " ")}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <ShoppingBag className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">No orders yet</p>
                    <Button className="mt-4">Browse Restaurants</Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Favorite Restaurants */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5" />
                  Favorite Restaurants
                </CardTitle>
                <CardDescription>Your go-to places for great food</CardDescription>
              </CardHeader>
              <CardContent>
                {favorites && favorites.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {favorites.map((fav) => (
                      <div
                        key={fav.restaurants.id}
                        className="flex items-center gap-4 p-4 border rounded-lg hover:shadow-md transition-shadow"
                      >
                        <img
                          src={fav.restaurants.image_url || "/placeholder.svg?height=60&width=60"}
                          alt={fav.restaurants.name}
                          className="w-15 h-15 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <h4 className="font-medium">{fav.restaurants.name}</h4>
                          <p className="text-sm text-gray-500">{fav.restaurants.cuisine_type}</p>
                          <div className="flex items-center gap-4 mt-2">
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 text-yellow-400 fill-current" />
                              <span className="text-sm">{fav.restaurants.rating}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4 text-gray-400" />
                              <span className="text-sm">{fav.restaurants.delivery_time} min</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Star className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">No favorite restaurants yet</p>
                    <Button className="mt-4">Explore Restaurants</Button>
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
