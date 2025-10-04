import { Suspense } from "react"
import { notFound } from "next/navigation"
import Image from "next/image"
import { Clock, Star, Truck, MapPin, Phone } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { PriceTier } from "@/components/ui/price-tier"
import { DeliveryBadge } from "@/components/ui/delivery-badge"
import { MenuSection } from "@/components/menu/menu-section"
import { MenuItemSkeleton } from "@/components/ui/loading-skeleton"
import { getRestaurantBySlug, getMenuItems } from "@/lib/actions/restaurants"
import { formatPrice, formatETA } from "@/lib/utils"

interface RestaurantPageProps {
  params: {
    slug: string
  }
}

export default async function RestaurantPage({ params }: RestaurantPageProps) {
  const restaurant = await getRestaurantBySlug(params.slug)

  if (!restaurant) {
    notFound()
  }

  const isFreeDelivery = restaurant.deliveryFeeCents === 0
  const isFastDelivery = restaurant.etaMax <= 25

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Restaurant Header */}
      <section className="relative">
        <div className="relative h-64 md:h-80 overflow-hidden">
          <Image
            src={restaurant.coverImage || "/placeholder.svg?height=320&width=1200&query=restaurant interior"}
            alt={restaurant.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        <div className="container relative -mt-16 md:-mt-20">
          <Card className="bg-background/95 backdrop-blur border shadow-lg">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">{restaurant.name}</h1>
                      <p className="text-muted-foreground mb-3">{restaurant.description}</p>
                    </div>
                    <PriceTier tier={restaurant.priceTier} className="ml-4" />
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{restaurant.rating.toFixed(1)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{formatETA(restaurant.etaMin, restaurant.etaMax)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Truck className="h-4 w-4" />
                      <span>{isFreeDelivery ? "Free delivery" : formatPrice(restaurant.deliveryFeeCents)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      <span>{restaurant.address}</span>
                    </div>
                    {restaurant.phone && (
                      <div className="flex items-center gap-1">
                        <Phone className="h-4 w-4" />
                        <span>{restaurant.phone}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {restaurant.cuisines.map((cuisine) => (
                      <Badge key={cuisine.slug} variant="secondary">
                        {cuisine.name}
                      </Badge>
                    ))}
                    {isFreeDelivery && <DeliveryBadge type="free" />}
                    {isFastDelivery && <DeliveryBadge type="fast" value={`${restaurant.etaMax} min`} />}
                  </div>

                  {restaurant.minimumOrderCents && restaurant.minimumOrderCents > 0 && (
                    <p className="text-sm text-muted-foreground">
                      Minimum order: {formatPrice(restaurant.minimumOrderCents)}
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Menu Section */}
      <section className="py-8">
        <div className="container">
          <Suspense fallback={<MenuSkeleton />}>
            <RestaurantMenu restaurantId={restaurant.id} restaurantName={restaurant.name} />
          </Suspense>
        </div>
      </section>

      <Footer />
    </div>
  )
}

async function RestaurantMenu({ restaurantId, restaurantName }: { restaurantId: string; restaurantName: string }) {
  const menuItems = await getMenuItems(restaurantId)

  if (menuItems.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <p className="text-muted-foreground">Menu coming soon...</p>
        </CardContent>
      </Card>
    )
  }

  // Group menu items by category
  const groupedItems = menuItems.reduce(
    (acc, item) => {
      const categoryName = item.category?.name || "Other"
      if (!acc[categoryName]) {
        acc[categoryName] = []
      }
      acc[categoryName].push(item)
      return acc
    },
    {} as Record<string, typeof menuItems>,
  )

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-foreground mb-2">Menu</h2>
        <p className="text-muted-foreground">Choose from our delicious selection</p>
      </div>

      {Object.entries(groupedItems).map(([categoryName, items]) => (
        <MenuSection
          key={categoryName}
          title={categoryName}
          restaurantId={restaurantId}
          restaurantName={restaurantName}
          items={items}
        />
      ))}
    </div>
  )
}

function MenuSkeleton() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <div className="h-8 w-32 bg-muted animate-pulse rounded mx-auto mb-2" />
        <div className="h-4 w-48 bg-muted animate-pulse rounded mx-auto" />
      </div>

      <div className="space-y-6">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="space-y-4">
            <div className="h-6 w-40 bg-muted animate-pulse rounded" />
            <div className="space-y-4">
              {Array.from({ length: 4 }, (_, j) => (
                <MenuItemSkeleton key={j} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
