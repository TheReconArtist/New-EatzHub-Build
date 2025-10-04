"use client"

import { Suspense, useState } from "react"
import { Search, Utensils, Clock, Shield, TrendingUp, DollarSign, Users, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { AddressInput } from "@/components/ui/address-input"
import { CuisineChip } from "@/components/ui/cuisine-chip"
import { RestaurantGrid } from "@/components/restaurant-grid"
import { RestaurantCardSkeleton } from "@/components/ui/loading-skeleton"
import { getFeaturedRestaurants, getPopularCuisines } from "@/lib/actions/restaurants"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function HomePage() {
  const router = useRouter()
  const [address, setAddress] = useState("")
  const [isDetecting, setIsDetecting] = useState(false)

  const handleLocationDetect = () => {
    setIsDetecting(true)
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          setAddress(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`)
          setIsDetecting(false)
        },
        (error) => {
          console.error("Error detecting location:", error)
          setIsDetecting(false)
        },
      )
    } else {
      console.error("Geolocation not supported")
      setIsDetecting(false)
    }
  }

  const handleSearch = () => {
    if (address.trim()) {
      router.push(`/search?address=${encodeURIComponent(address)}`)
    } else {
      router.push("/search")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-primary/20 via-background to-accent/20" />
        <div className="container relative z-10">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              Welcome to <span className="text-primary">EatzHub</span>, the future of food delivery
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Support your favorite local restaurants. Zero commission fees means more money stays with the businesses
              you love.
            </p>

            <div className="max-w-md mx-auto mb-8">
              <div className="flex gap-2">
                <AddressInput
                  placeholder="Enter your delivery address"
                  className="h-12 text-base"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  onLocationDetect={handleLocationDetect}
                  isDetecting={isDetecting}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSearch()
                    }
                  }}
                />
                <Button size="lg" className="h-12 px-6" onClick={handleSearch}>
                  <Search className="h-4 w-4 mr-2" />
                  Search
                </Button>
              </div>
            </div>

            {/* Value Props */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <Card>
                <CardContent className="p-6 text-center">
                  <Shield className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">100% to Restaurants</h3>
                  <p className="text-sm text-muted-foreground">Restaurants keep every penny of your order value</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <Clock className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Fast Delivery</h3>
                  <p className="text-sm text-muted-foreground">Quick delivery from your favorite local spots</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <Utensils className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Local Favorites</h3>
                  <p className="text-sm text-muted-foreground">Discover amazing restaurants in your neighborhood</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Browse by Cuisine</h2>
            <p className="text-muted-foreground">Explore restaurants by your favorite food types</p>
          </div>
          <Suspense fallback={<CuisinesSkeleton />}>
            <PopularCuisines />
          </Suspense>
        </div>
      </section>

      {/* Growth Partners Section */}
      <section className="relative py-20 overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center p-2 bg-primary/10 rounded-full mb-4">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Become a <span className="text-primary">Growth Partner</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Earn unlimited income by helping restaurants switch to a better delivery platform
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all hover:shadow-lg">
                <CardContent className="p-8 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                    <DollarSign className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">$500 Per Signup</h3>
                  <p className="text-muted-foreground">
                    Earn $500 for every restaurant you bring to EatzHub, plus 5% recurring commission
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all hover:shadow-lg">
                <CardContent className="p-8 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                    <Award className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">Easy Sell</h3>
                  <p className="text-muted-foreground">
                    We charge 12-18% vs competitors' 20-30%. Restaurants save thousands monthly
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all hover:shadow-lg">
                <CardContent className="p-8 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">Full Support</h3>
                  <p className="text-muted-foreground">
                    Get sales materials, training, and dedicated support to close more deals
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="bg-card border-2 border-primary/20 rounded-xl p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">Why Restaurants Choose EatzHub</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <div className="flex-shrink-0 w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mr-3 mt-0.5">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                      </div>
                      <div>
                        <span className="font-semibold text-foreground">Save 40-60% on fees:</span>
                        <span className="text-muted-foreground"> 12-18% vs 20-30% competitors charge</span>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0 w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mr-3 mt-0.5">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                      </div>
                      <div>
                        <span className="font-semibold text-foreground">Keep more profit:</span>
                        <span className="text-muted-foreground"> A $50 order saves them $4-6 instantly</span>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0 w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mr-3 mt-0.5">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                      </div>
                      <div>
                        <span className="font-semibold text-foreground">No hidden fees:</span>
                        <span className="text-muted-foreground"> Transparent pricing, no surprises</span>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0 w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mr-3 mt-0.5">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                      </div>
                      <div>
                        <span className="font-semibold text-foreground">Easy switch:</span>
                        <span className="text-muted-foreground"> We handle the entire onboarding process</span>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-primary to-accent p-8 rounded-xl text-white">
                  <h4 className="text-2xl font-bold mb-6">Ready to Start Earning?</h4>
                  <div className="space-y-4">
                    <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                      <div className="text-3xl font-bold mb-1">Up to $500 or more</div>
                      <div className="text-sm opacity-90">Per restaurant signup</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                      <div className="text-xl font-bold mb-1">Earn Recurring monthly commission!</div>
                    </div>
                    <Button size="lg" className="w-full bg-white text-primary hover:bg-white/90 font-semibold" asChild>
                      <Link href="/growth-partners">Apply Now - It's Free</Link>
                    </Button>
                    <p className="text-xs text-center opacity-75">Join hundreds of partners earning with EatzHub</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Top Rated Near You</h2>
              <p className="text-muted-foreground">Highly rated restaurants in San Francisco</p>
            </div>
            <Button variant="outline" asChild>
              <a href="/search">View All</a>
            </Button>
          </div>

          <Suspense fallback={<FeaturedRestaurantsSkeleton />}>
            <FeaturedRestaurants />
          </Suspense>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-primary/10 via-background to-accent/10">
        <div className="container">
          <Card className="bg-primary text-primary-foreground border-0 shadow-xl">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl font-bold mb-4">Ready to support local restaurants?</h2>
              <p className="text-primary-foreground/90 mb-8 text-lg">
                Join thousands of customers who choose to keep 100% of their order value with local businesses.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary">
                  <Search className="mr-2 h-4 w-4" />
                  Find Restaurants
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                  asChild
                >
                  <Link href="/restaurant-signup">
                    <Utensils className="mr-2 h-4 w-4" />
                    Partner With Us
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}

async function PopularCuisines() {
  const cuisines = await getPopularCuisines("san-francisco", 12)

  return (
    <div className="flex flex-wrap justify-center gap-3">
      {cuisines.map((cuisine) => (
        <CuisineChip
          key={cuisine.slug}
          name={cuisine.name}
          onClick={() => {
            window.location.href = `/search?cuisine=${cuisine.slug}`
          }}
        />
      ))}
    </div>
  )
}

async function FeaturedRestaurants() {
  const restaurants = await getFeaturedRestaurants("san-francisco", 8)

  return <RestaurantGrid restaurants={restaurants} />
}

function CuisinesSkeleton() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {Array.from({ length: 12 }, (_, i) => (
        <div key={i} className="h-8 w-20 bg-muted animate-pulse rounded-full" />
      ))}
    </div>
  )
}

function FeaturedRestaurantsSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: 8 }, (_, i) => (
        <RestaurantCardSkeleton key={i} />
      ))}
    </div>
  )
}
