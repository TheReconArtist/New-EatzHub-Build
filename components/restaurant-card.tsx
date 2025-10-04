"use client"

import Image from "next/image"
import Link from "next/link"
import { Clock, Star, Truck } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PriceTier } from "@/components/ui/price-tier"
import { DeliveryBadge } from "@/components/ui/delivery-badge"
import { formatPrice, formatETA } from "@/lib/utils"
import { cn } from "@/lib/utils"

interface RestaurantCardProps {
  restaurant: {
    id: string
    name: string
    slug: string
    rating: number
    priceTier: number
    coverImage: string | null
    etaMin: number
    etaMax: number
    deliveryFeeCents: number
    cuisines: Array<{ name: string; slug: string }>
  }
  className?: string
}

export function RestaurantCard({ restaurant, className }: RestaurantCardProps) {
  const isFreeDelivery = restaurant.deliveryFeeCents === 0
  const isFastDelivery = restaurant.etaMax <= 25

  return (
    <Card className={cn("group overflow-hidden transition-all hover:shadow-lg", className)}>
      <Link href={`/r/${restaurant.slug}`}>
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={restaurant.coverImage || "/placeholder.svg?height=200&width=300&query=restaurant"}
            alt={restaurant.name}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute top-2 left-2 flex gap-1">
            {isFreeDelivery && <DeliveryBadge type="free" />}
            {isFastDelivery && <DeliveryBadge type="fast" value={`${restaurant.etaMax} min`} />}
          </div>
        </div>

        <CardContent className="p-4">
          <div className="space-y-2">
            <div className="flex items-start justify-between">
              <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                {restaurant.name}
              </h3>
              <PriceTier tier={restaurant.priceTier} />
            </div>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                <span className="font-medium">{restaurant.rating.toFixed(1)}</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span>{formatETA(restaurant.etaMin, restaurant.etaMax)}</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1">
                <Truck className="h-3 w-3" />
                <span>{isFreeDelivery ? "Free" : formatPrice(restaurant.deliveryFeeCents)}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1">
              {restaurant.cuisines.slice(0, 3).map((cuisine) => (
                <Badge key={cuisine.slug} variant="secondary" className="text-xs">
                  {cuisine.name}
                </Badge>
              ))}
              {restaurant.cuisines.length > 3 && (
                <Badge variant="secondary" className="text-xs">
                  +{restaurant.cuisines.length - 3}
                </Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Link>
    </Card>
  )
}
