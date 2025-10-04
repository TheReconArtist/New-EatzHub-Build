import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { RestaurantGrid } from "@/components/restaurant-grid"
import { RestaurantCardSkeleton } from "@/components/ui/loading-skeleton"
import { getRestaurants } from "@/lib/actions/restaurants"
import { Search, SlidersHorizontal } from "lucide-react"

interface CuisinePageProps {
  params: {
    slug: string
  }
  searchParams: {
    page?: string
    sort?: string
    rating?: string
  }
}

const cuisineMap: Record<string, { name: string; description: string; emoji: string }> = {
  italian: {
    name: "Italian",
    description: "Authentic pasta, pizza, and traditional Italian dishes",
    emoji: "🍝",
  },
  chinese: {
    name: "Chinese",
    description: "Traditional and modern Chinese cuisine",
    emoji: "🥡",
  },
  mexican: {
    name: "Mexican",
    description: "Tacos, burritos, and authentic Mexican flavors",
    emoji: "🌮",
  },
  japanese: {
    name: "Japanese",
    description: "Sushi, ramen, and traditional Japanese dishes",
    emoji: "🍣",
  },
  indian: {
    name: "Indian",
    description: "Curries, biryanis, and aromatic Indian spices",
    emoji: "🍛",
  },
  thai: {
    name: "Thai",
    description: "Pad thai, curries, and authentic Thai flavors",
    emoji: "🍜",
  },
  american: {
    name: "American",
    description: "Burgers, BBQ, and classic American comfort food",
    emoji: "🍔",
  },
  mediterranean: {
    name: "Mediterranean",
    description: "Fresh, healthy Mediterranean cuisine",
    emoji: "🥙",
  },
}

export async function generateMetadata({ params }: CuisinePageProps): Promise<Metadata> {
  const cuisine = cuisineMap[params.slug]
  if (!cuisine) {
    return {
      title: "Cuisine Not Found - EatzHub",
    }
  }

  return {
    title: `${cuisine.name} Restaurants - EatzHub`,
    description: `Order ${cuisine.name.toLowerCase()} food delivery from the best restaurants. ${cuisine.description}`,
  }
}

export default async function CuisinePage({ params, searchParams }: CuisinePageProps) {
  const cuisine = cuisineMap[params.slug]
  if (!cuisine) {
    notFound()
  }

  const page = Number.parseInt(searchParams.page || "1")
  const sortBy = (searchParams.sort as "rating" | "eta" | "price") || "rating"
  const rating = searchParams.rating ? Number.parseFloat(searchParams.rating) : undefined

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="py-16 bg-muted/50">
          <div className="container">
            <div className="text-center max-w-3xl mx-auto">
              <div className="text-6xl mb-4">{cuisine.emoji}</div>
              <Badge variant="secondary" className="mb-4">
                Cuisine
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
                {cuisine.name} <span className="text-primary">Restaurants</span>
              </h1>
              <p className="text-xl text-muted-foreground text-pretty">{cuisine.description}</p>
            </div>
          </div>
        </section>

        {/* Filters and Results */}
        <section className="py-8">
          <div className="container">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-4">
                <Button variant="outline" size="sm">
                  <SlidersHorizontal className="h-4 w-4 mr-2" />
                  Filters
                </Button>
                <Button variant="outline" size="sm">
                  <Search className="h-4 w-4 mr-2" />
                  Search
                </Button>
              </div>
              <div className="text-sm text-muted-foreground">Showing {cuisine.name} restaurants in San Francisco</div>
            </div>

            <Suspense fallback={<CuisineRestaurantsSkeleton />}>
              <CuisineRestaurants slug={params.slug} page={page} sortBy={sortBy} rating={rating} />
            </Suspense>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

async function CuisineRestaurants({
  slug,
  page,
  sortBy,
  rating,
}: {
  slug: string
  page: number
  sortBy: string
  rating?: number
}) {
  const cuisine = cuisineMap[slug]
  if (!cuisine) return null

  const { restaurants } = await getRestaurants("san-francisco", {
    cuisine: cuisine.name.toLowerCase(),
    page,
    sortBy: sortBy as "rating" | "eta" | "price",
    rating,
    limit: 12,
  })

  if (restaurants.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🍽️</div>
        <h3 className="text-xl font-semibold mb-2">No {cuisine.name} restaurants found</h3>
        <p className="text-muted-foreground">Try adjusting your filters or check back later.</p>
      </div>
    )
  }

  return <RestaurantGrid restaurants={restaurants} />
}

function CuisineRestaurantsSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: 12 }, (_, i) => (
        <RestaurantCardSkeleton key={i} />
      ))}
    </div>
  )
}
