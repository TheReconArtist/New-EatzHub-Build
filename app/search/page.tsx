"use client"

import { Suspense, useState, useEffect } from "react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { SearchInput } from "@/components/ui/search-input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RestaurantGrid } from "@/components/restaurant-grid"
import { getRestaurants, getPopularCuisines } from "@/lib/actions/restaurants"
import { Filter, X } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"
import { Badge } from "@/components/ui/badge"

export default function SearchPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [restaurants, setRestaurants] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [showMoreFilters, setShowMoreFilters] = useState(false)

  const filters = {
    query: searchParams.get("query") || "",
    cuisine: searchParams.get("cuisine") || "",
    address: searchParams.get("address") || "",
    priceMax: searchParams.get("price") ? Number.parseInt(searchParams.get("price")!) : undefined,
    rating: searchParams.get("rating") ? Number.parseFloat(searchParams.get("rating")!) : undefined,
    sortBy: (searchParams.get("sort") as "rating" | "eta" | "price" | "distance") || "rating",
    page: searchParams.get("page") ? Number.parseInt(searchParams.get("page")!) : 1,
  }

  useEffect(() => {
    const fetchRestaurants = async () => {
      setIsLoading(true)
      const { restaurants: data } = await getRestaurants("san-francisco", filters)
      setRestaurants(data)
      setIsLoading(false)
    }
    fetchRestaurants()
  }, [searchParams])

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value && value !== "all" && value !== "any") {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    router.push(`/search?${params.toString()}`)
  }

  const clearFilters = () => {
    router.push("/search")
  }

  const activeFiltersCount = [filters.query, filters.cuisine, filters.priceMax, filters.rating].filter(Boolean).length

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container py-8">
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4">
            {filters.query ? `Results for "${filters.query}"` : "All Restaurants"}
          </h1>
          <p className="text-muted-foreground">
            {filters.address ? `Delivering to ${filters.address}` : "Discover amazing restaurants in San Francisco"}
          </p>
        </div>

        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 p-4 bg-muted/30 rounded-lg">
            <div className="flex-1">
              <SearchInput
                placeholder="Search restaurants..."
                defaultValue={filters.query}
                onSearch={(value) => updateFilter("query", value)}
                className="w-full"
              />
            </div>

            <Select value={filters.cuisine || "all"} onValueChange={(value) => updateFilter("cuisine", value)}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Cuisine" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Cuisines</SelectItem>
                <Suspense fallback={<SelectItem value="loading">Loading...</SelectItem>}>
                  <CuisineOptions />
                </Suspense>
              </SelectContent>
            </Select>

            <Select
              value={filters.priceMax?.toString() || "any"}
              onValueChange={(value) => updateFilter("price", value)}
            >
              <SelectTrigger className="w-full md:w-32">
                <SelectValue placeholder="Price" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any Price</SelectItem>
                <SelectItem value="1">$</SelectItem>
                <SelectItem value="2">$$</SelectItem>
                <SelectItem value="3">$$$</SelectItem>
                <SelectItem value="4">$$$$</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filters.sortBy || "rating"} onValueChange={(value) => updateFilter("sort", value)}>
              <SelectTrigger className="w-full md:w-40">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rating">Rating</SelectItem>
                <SelectItem value="eta">Delivery Time</SelectItem>
                <SelectItem value="price">Price</SelectItem>
                <SelectItem value="distance">Distance</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" size="sm" onClick={() => setShowMoreFilters(!showMoreFilters)}>
              <Filter className="h-4 w-4 mr-2" />
              More Filters
              {activeFiltersCount > 0 && (
                <Badge variant="secondary" className="ml-2">
                  {activeFiltersCount}
                </Badge>
              )}
            </Button>
          </div>

          {showMoreFilters && (
            <div className="mt-4 p-4 bg-muted/30 rounded-lg">
              <div className="flex flex-wrap gap-4">
                <div className="flex-1 min-w-[200px]">
                  <label className="text-sm font-medium mb-2 block">Minimum Rating</label>
                  <Select
                    value={filters.rating?.toString() || "any"}
                    onValueChange={(value) => updateFilter("rating", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Any rating" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any rating</SelectItem>
                      <SelectItem value="4.5">4.5+ ⭐</SelectItem>
                      <SelectItem value="4.0">4.0+ ⭐</SelectItem>
                      <SelectItem value="3.5">3.5+ ⭐</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}

          {activeFiltersCount > 0 && (
            <div className="mt-4 flex flex-wrap gap-2 items-center">
              <span className="text-sm text-muted-foreground">Active filters:</span>
              {filters.query && (
                <Badge variant="secondary" className="gap-1">
                  Search: {filters.query}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => updateFilter("query", "")} />
                </Badge>
              )}
              {filters.cuisine && (
                <Badge variant="secondary" className="gap-1">
                  Cuisine: {filters.cuisine}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => updateFilter("cuisine", "")} />
                </Badge>
              )}
              {filters.priceMax && (
                <Badge variant="secondary" className="gap-1">
                  Price: {"$".repeat(filters.priceMax)}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => updateFilter("price", "")} />
                </Badge>
              )}
              {filters.rating && (
                <Badge variant="secondary" className="gap-1">
                  Rating: {filters.rating}+ ⭐
                  <X className="h-3 w-3 cursor-pointer" onClick={() => updateFilter("rating", "")} />
                </Badge>
              )}
              <Button variant="ghost" size="sm" onClick={clearFilters} className="h-6 text-xs">
                Clear all
              </Button>
            </div>
          )}
        </div>

        {/* Results */}
        <RestaurantGrid restaurants={restaurants} isLoading={isLoading} />
      </div>

      <Footer />
    </div>
  )
}

async function CuisineOptions() {
  const cuisines = await getPopularCuisines("san-francisco", 20)

  return (
    <>
      {cuisines.map((cuisine) => (
        <SelectItem key={cuisine.slug} value={cuisine.slug}>
          {cuisine.name}
        </SelectItem>
      ))}
    </>
  )
}
