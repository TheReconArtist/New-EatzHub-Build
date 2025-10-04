"use client"

import { useState } from "react"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Clock, MapPin, Heart, Share2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface RestaurantHeroProps {
  restaurant: {
    id: string
    name: string
    cuisine_type: string
    description?: string
    logo_url?: string
    cover_image_url?: string
    average_rating: number
    total_reviews: number
    estimated_delivery_time: number
    delivery_fee: number
    minimum_order_amount: string
    city: string
    state: string
    is_featured: boolean
  }
  isOpen: boolean
}

export function RestaurantHero({ restaurant, isOpen }: RestaurantHeroProps) {
  const [isFavorited, setIsFavorited] = useState(false)
  const [imageError, setImageError] = useState(false)

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: restaurant.name,
          text: `Check out ${restaurant.name} on EatzHub!`,
          url: window.location.href,
        })
      } catch (error) {
        console.log("Error sharing:", error)
      }
    } else {
      // Fallback to copying URL
      navigator.clipboard.writeText(window.location.href)
    }
  }

  return (
    <div className="relative">
      {/* Cover Image */}
      <div className="relative h-80 md:h-96 overflow-hidden">
        <Image
          src={
            !imageError && restaurant.cover_image_url
              ? restaurant.cover_image_url
              : "/placeholder.svg?height=400&width=800&query=restaurant interior"
          }
          alt={`${restaurant.name} interior`}
          fill
          className="object-cover"
          priority
          onError={() => setImageError(true)}
        />
        {/* Reduced gradient overlay intensity for more vibrant restaurant images like Uber Eats */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {/* Action Buttons */}
        <div className="absolute top-4 right-4 flex gap-2">
          <Button
            size="sm"
            variant="secondary"
            className="bg-white/95 hover:bg-white text-foreground shadow-lg"
            onClick={() => setIsFavorited(!isFavorited)}
          >
            <Heart className={cn("h-4 w-4", isFavorited && "fill-red-500 text-red-500")} />
          </Button>
          <Button
            size="sm"
            variant="secondary"
            className="bg-white/95 hover:bg-white text-foreground shadow-lg"
            onClick={handleShare}
          >
            <Share2 className="h-4 w-4" />
          </Button>
        </div>

        {/* Featured Badge */}
        {restaurant.is_featured && (
          <div className="absolute top-4 left-4">
            <Badge className="bg-primary text-primary-foreground">Featured</Badge>
          </div>
        )}
      </div>

      {/* Restaurant Info Overlay */}
      <div className="container relative -mt-20 z-10">
        <Card className="bg-background/95 backdrop-blur border shadow-lg">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="flex-1">
                <div className="flex items-start gap-4 mb-4">
                  {restaurant.logo_url && (
                    <div className="h-16 w-16 rounded-xl bg-background border-2 border-border overflow-hidden flex-shrink-0">
                      <Image
                        src={restaurant.logo_url || "/placeholder.svg"}
                        alt={`${restaurant.name} logo`}
                        width={64}
                        height={64}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <h1 className="text-2xl md:text-3xl font-bold text-foreground truncate">{restaurant.name}</h1>
                      <Badge variant={isOpen ? "default" : "secondary"} className="flex-shrink-0">
                        {isOpen ? "Open" : "Closed"}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground mb-2">{restaurant.cuisine_type}</p>
                    {restaurant.description && (
                      <p className="text-sm text-muted-foreground line-clamp-2">{restaurant.description}</p>
                    )}
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center gap-6 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{restaurant.average_rating.toFixed(1)}</span>
                    <span className="text-muted-foreground">({restaurant.total_reviews})</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{restaurant.estimated_delivery_time} min</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>
                      {restaurant.city}, {restaurant.state}
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Info Cards */}
              <div className="flex lg:flex-col gap-4 lg:w-80">
                <Card className="flex-1 lg:flex-none">
                  <CardContent className="p-4 text-center">
                    <div className="text-lg font-bold text-primary mb-1">${restaurant.delivery_fee.toFixed(2)}</div>
                    <div className="text-xs text-muted-foreground">Delivery Fee</div>
                  </CardContent>
                </Card>
                <Card className="flex-1 lg:flex-none">
                  <CardContent className="p-4 text-center">
                    <div className="text-lg font-bold text-primary mb-1">
                      ${Number.parseFloat(restaurant.minimum_order_amount).toFixed(2)}
                    </div>
                    <div className="text-xs text-muted-foreground">Minimum Order</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
