"use client"

import { notFound } from "next/navigation"
import { Suspense } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { RestaurantGrid } from "@/components/restaurant-grid"
import { RestaurantCardSkeleton } from "@/components/ui/loading-skeleton"
import { getRestaurants, getPopularCuisines } from "@/lib/actions/restaurants"
import { CuisineChip } from "@/components/ui/cuisine-chip"
import { MapPin, Users, Clock } from "lucide-react"

interface CityPageProps {
  params: {
    slug: string
  }
  searchParams: {
    page?: string
    sort?: string
    cuisine?: string
  }
}

const cityMap: Record<string, { name: string; state: string; description: string }> = {
  "san-francisco": {
    name: "San Francisco",
    state: "CA",
    description: "Diverse culinary scene from food trucks to Michelin stars",
  },
  "new-york": {
    name: "New York",
    state: "NY",
    description: "The city that never sleeps, with food that never disappoints",
  },
  "los-angeles": {
    name: "Los Angeles",
    state: "CA",
    description: "From food trucks to celebrity chef restaurants",
  },
  chicago: {
    name: "Chicago",
    state: "IL",
    description: "Deep dish pizza and so much more",
  },
  seattle: {
    name: "Seattle",
    state: "WA",
    description: "Coffee culture and Pacific Northwest cuisine",
  },
  austin: {
    name: "Austin",
    state: "TX",
    description: "Keep it weird with amazing BBQ and food trucks",
  },
}

export function CityPageClient({ params, searchParams }: CityPageProps) {
  const city = cityMap[params.slug]
  if (!city) {
    notFound()
  }

  const page = Number.parseInt(searchParams.page || "1")
  const sortBy = (searchParams.sort as "rating" | "eta" | "price") || "rating"
  const cuisine = searchParams.cuisine

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="py-16 bg-muted/50">
          <div className="container">
            <div className="text-center max-w-3xl mx-auto">
              <Badge variant="secondary" className="mb-4">
                <MapPin className="h-3 w-3 mr-1" />
                {city.state}
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
                Food delivery in <span className="text-primary">{city.name}</span>
              </h1>
              <p className="text-xl text-muted-foreground text-pretty mb-8">{city.description}</p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
                <div className="flex items-center justify-center space-x-2 text-sm">
                  <Users className="h-4 w-4 text-primary" />
                  <span>500+ Restaurants</span>
                </div>
                <div className="flex items-center justify-center space-x-2 text-sm">
                  <Clock className="h-4 w-4 text-primary" />
                  <span>30 min average</span>
                </div>
                <div className="flex items-center justify-center space-x-2 text-sm">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span>City-wide delivery</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Popular Cuisines */}
        <section className="py-8 border-b">
          <div className="container">
            <h2 className="text-2xl font-bold text-foreground mb-6">Popular Cuisines in {city.name}</h2>
            <Suspense fallback={<CuisinesSkeleton />}>
              <PopularCuisines citySlug={params.slug} />
            </Suspense>
          </div>
        </section>

        {/* Restaurants */}
        <section className="py-8">
          <div className="container">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-foreground">
                {cuisine ? `${cuisine} restaurants` : "All restaurants"} in {city.name}
              </h2>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  Sort: {sortBy === "rating" ? "Rating" : sortBy === "eta" ? "Delivery Time" : "Price"}
                </Button>
              </div>
            </div>

            <Suspense fallback={<CityRestaurantsSkeleton />}>
              <CityRestaurants citySlug={params.slug} page={page} sortBy={sortBy} cuisine={cuisine} />
            </Suspense>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

async function PopularCuisines({ citySlug }: { citySlug: string }) {
  const cuisines = await getPopularCuisines(citySlug, 12)

  return (
    <div className="flex flex-wrap gap-3">
      {cuisines.map((cuisine) => (
        <CuisineChip
          key={cuisine.slug}
          name={cuisine.name}
          onClick={() => {
            window.location.href = `/cuisine/${cuisine.slug}`
          }}
        />
      ))}
    </div>
  )
}

async function CityRestaurants({
  citySlug,
  page,
  sortBy,
  cuisine,
}: {
  citySlug: string
  page: number
  sortBy: string
  cuisine?: string
}) {
  const { restaurants } = await getRestaurants(citySlug, {
    cuisine,
    page,
    sortBy: sortBy as "rating" | "eta" | "price",
    limit: 12,
  })

  if (restaurants.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🍽️</div>
        <h3 className="text-xl font-semibold mb-2">No restaurants found</h3>
        <p className="text-muted-foreground">Try adjusting your filters or check back later.</p>
      </div>
    )
  }

  return <RestaurantGrid restaurants={restaurants} />
}

function CuisinesSkeleton() {
  return (
    <div className="flex flex-wrap gap-3">
      {Array.from({ length: 12 }, (_, i) => (
        <div key={i} className="h-8 w-20 bg-muted animate-pulse rounded-full" />
      ))}
    </div>
  )
}

function CityRestaurantsSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: 12 }, (_, i) => (
        <RestaurantCardSkeleton key={i} />
      ))}
    </div>
  )
}
