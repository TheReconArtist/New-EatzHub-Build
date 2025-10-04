import { notFound } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { MapPin, Phone, Globe } from "lucide-react"
import { CartProvider } from "@/components/cart/cart-context"
import { RestaurantHero } from "@/components/restaurant/restaurant-hero"
import { MenuSection } from "@/components/restaurant/menu-section"
import { EnhancedCartSidebar } from "@/components/cart/enhanced-cart-sidebar"

interface PageProps {
  params: Promise<{ slug: string }>
}

export default async function RestaurantPage({ params }: PageProps) {
  const { slug } = await params
  const supabase = await createClient()

  // Get restaurant by slug (we'll use ID for now, but in production you'd have a slug field)
  const { data: restaurant } = await supabase
    .from("restaurants")
    .select("*")
    .eq("id", slug)
    .eq("is_active", true)
    .single()

  if (!restaurant) {
    notFound()
  }

  // Get menu categories and items
  const { data: categories } = await supabase
    .from("menu_categories")
    .select(`
      *,
      menu_items(*)
    `)
    .eq("restaurant_id", restaurant.id)
    .eq("is_active", true)
    .order("display_order")

  // Get restaurant hours
  const { data: hours } = await supabase
    .from("restaurant_hours")
    .select("*")
    .eq("restaurant_id", restaurant.id)
    .order("day_of_week")

  const isOpen = true // Simplified for now

  return (
    <CartProvider restaurantId={restaurant.id}>
      <div className="min-h-screen bg-background">
        <RestaurantHero restaurant={restaurant} isOpen={isOpen} />

        <div className="container py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1">
              <div className="space-y-8">
                {categories && categories.length > 0 ? (
                  categories.map((category: any) => <MenuSection key={category.id} category={category} />)
                ) : (
                  <Card>
                    <CardContent className="p-8 text-center">
                      <p className="text-muted-foreground">Menu coming soon...</p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>

            {/* Contact Info Sidebar */}
            <div className="lg:w-80">
              <Card className="sticky top-4">
                <CardHeader>
                  <CardTitle>Restaurant Info</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">Address</span>
                    </div>
                    <p className="text-sm text-muted-foreground ml-6">
                      {restaurant.street_address}
                      <br />
                      {restaurant.city}, {restaurant.state} {restaurant.postal_code}
                    </p>
                  </div>

                  {restaurant.phone && (
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">Phone</span>
                      </div>
                      <p className="text-sm text-muted-foreground ml-6">{restaurant.phone}</p>
                    </div>
                  )}

                  {restaurant.website_url && (
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Globe className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">Website</span>
                      </div>
                      <a
                        href={restaurant.website_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-primary hover:text-primary/80 ml-6"
                      >
                        Visit Website
                      </a>
                    </div>
                  )}

                  <Separator />

                  <div>
                    <h4 className="font-medium mb-2">Hours</h4>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      {hours && hours.length > 0 ? (
                        hours.map((hour: any) => {
                          const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
                          return (
                            <div key={hour.id} className="flex justify-between">
                              <span>{days[hour.day_of_week]}</span>
                              <span>{hour.is_closed ? "Closed" : `${hour.open_time} - ${hour.close_time}`}</span>
                            </div>
                          )
                        })
                      ) : (
                        <p>Hours not available</p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        <EnhancedCartSidebar />
      </div>
    </CartProvider>
  )
}
