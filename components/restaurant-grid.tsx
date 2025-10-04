"use client"

import { RestaurantCard } from "@/components/restaurant-card"
import { RestaurantCardSkeleton } from "@/components/ui/loading-skeleton"
import { EmptyState } from "@/components/ui/empty-state"
import { Store } from "lucide-react"

interface Restaurant {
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

interface RestaurantGridProps {
  restaurants: Restaurant[]
  isLoading?: boolean
  className?: string
}

export function RestaurantGrid({ restaurants, isLoading = false, className }: RestaurantGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }, (_, i) => (
          <RestaurantCardSkeleton key={i} />
        ))}
      </div>
    )
  }

  if (restaurants.length === 0) {
    return (
      <EmptyState
        icon={Store}
        title="No restaurants found"
        description="Try adjusting your search criteria or browse different cuisines."
        action={{
          label: "Clear filters",
          onClick: () => window.location.reload(),
        }}
      />
    )
  }

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 ${className}`}>
      {restaurants.map((restaurant) => (
        <RestaurantCard key={restaurant.id} restaurant={restaurant} />
      ))}
    </div>
  )
}
