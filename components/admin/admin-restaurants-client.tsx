"use client"

import { useState, useEffect } from "react"
import { AdminSidebar } from "./admin-sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, MapPin, Star } from "lucide-react"

interface Restaurant {
  id: string
  name: string
  address: string
  cuisine: string
  rating: number
  status: "active" | "inactive" | "pending"
  total_orders: number
}

export function AdminRestaurantsClient() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([])
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    // Fetch restaurants - demo data for now
    setRestaurants([
      {
        id: "1",
        name: "Pizza Palace",
        address: "123 Main St, City",
        cuisine: "Italian",
        rating: 4.5,
        status: "active",
        total_orders: 245,
      },
      // Add more demo restaurants
    ])
  }, [])

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-purple-600 via-purple-500 to-blue-500">
      <AdminSidebar />

      <div className="flex-1 p-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Restaurants</h1>
            <p className="text-purple-100">Manage restaurant partners</p>
          </div>
          <Button className="bg-white text-purple-600 hover:bg-purple-50 gap-2">
            <Plus className="h-4 w-4" />
            Add Restaurant
          </Button>
        </div>

        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search restaurants..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {restaurants.map((restaurant) => (
            <Card key={restaurant.id} className="p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-bold text-lg mb-1">{restaurant.name}</h3>
                  <Badge variant={restaurant.status === "active" ? "default" : "secondary"}>{restaurant.status}</Badge>
                </div>
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star className="h-4 w-4 fill-current" />
                  <span className="font-medium">{restaurant.rating}</span>
                </div>
              </div>

              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 mt-0.5" />
                  <span>{restaurant.address}</span>
                </div>
                <p>Cuisine: {restaurant.cuisine}</p>
                <p className="font-medium text-teal-600">{restaurant.total_orders} total orders</p>
              </div>

              <div className="mt-4 pt-4 border-t flex gap-2">
                <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                  View Details
                </Button>
                <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                  Edit
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
