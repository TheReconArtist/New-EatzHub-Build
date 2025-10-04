"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Filter, Leaf, Wheat, Clock, Star, DollarSign } from "lucide-react"

interface AdvancedFiltersProps {
  onFiltersChange: (filters: any) => void
  currentFilters: any
}

export function AdvancedFilters({ onFiltersChange, currentFilters }: AdvancedFiltersProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [localFilters, setLocalFilters] = useState(currentFilters)

  const dietaryOptions = [
    { id: "vegetarian", label: "Vegetarian", icon: Leaf },
    { id: "vegan", label: "Vegan", icon: Leaf },
    { id: "gluten_free", label: "Gluten Free", icon: Wheat },
    { id: "halal", label: "Halal", icon: null },
    { id: "kosher", label: "Kosher", icon: null },
  ]

  const featureOptions = [
    { id: "free_delivery", label: "Free Delivery", icon: null },
    { id: "fast_delivery", label: "Fast Delivery (< 30 min)", icon: Clock },
    { id: "highly_rated", label: "Highly Rated (4.5+)", icon: Star },
    { id: "new_restaurant", label: "New Restaurant", icon: null },
    { id: "offers_deals", label: "Has Deals", icon: DollarSign },
  ]

  const handleFilterChange = (key: string, value: any) => {
    const newFilters = { ...localFilters, [key]: value }
    setLocalFilters(newFilters)
  }

  const handleApplyFilters = () => {
    onFiltersChange(localFilters)
    setIsOpen(false)
  }

  const handleClearFilters = () => {
    const clearedFilters = {
      dietary: [],
      features: [],
      priceRange: [0, 50],
      deliveryTime: [0, 60],
      rating: [0, 5],
    }
    setLocalFilters(clearedFilters)
    onFiltersChange(clearedFilters)
  }

  const activeFilterCount = Object.values(localFilters).filter((value) =>
    Array.isArray(value) ? value.length > 0 : value !== null && value !== undefined,
  ).length

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm" className="relative bg-transparent">
          <Filter className="h-4 w-4 mr-2" />
          More Filters
          {activeFilterCount > 0 && (
            <Badge className="ml-2 h-5 w-5 p-0 text-xs flex items-center justify-center">{activeFilterCount}</Badge>
          )}
        </Button>
      </SheetTrigger>

      <SheetContent className="w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>Advanced Filters</SheetTitle>
        </SheetHeader>

        <div className="space-y-6 py-6">
          {/* Dietary Preferences */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Dietary Preferences</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {dietaryOptions.map((option) => (
                <div key={option.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={option.id}
                    checked={localFilters.dietary?.includes(option.id)}
                    onCheckedChange={(checked) => {
                      const current = localFilters.dietary || []
                      const updated = checked
                        ? [...current, option.id]
                        : current.filter((id: string) => id !== option.id)
                      handleFilterChange("dietary", updated)
                    }}
                  />
                  <Label htmlFor={option.id} className="flex items-center gap-2 text-sm">
                    {option.icon && <option.icon className="h-4 w-4" />}
                    {option.label}
                  </Label>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Features */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Features</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {featureOptions.map((option) => (
                <div key={option.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={option.id}
                    checked={localFilters.features?.includes(option.id)}
                    onCheckedChange={(checked) => {
                      const current = localFilters.features || []
                      const updated = checked
                        ? [...current, option.id]
                        : current.filter((id: string) => id !== option.id)
                      handleFilterChange("features", updated)
                    }}
                  />
                  <Label htmlFor={option.id} className="flex items-center gap-2 text-sm">
                    {option.icon && <option.icon className="h-4 w-4" />}
                    {option.label}
                  </Label>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Price Range */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Price Range</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Slider
                  value={localFilters.priceRange || [0, 50]}
                  onValueChange={(value) => handleFilterChange("priceRange", value)}
                  max={50}
                  step={5}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>${localFilters.priceRange?.[0] || 0}</span>
                  <span>${localFilters.priceRange?.[1] || 50}+</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Delivery Time */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Max Delivery Time</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Slider
                  value={localFilters.deliveryTime || [0, 60]}
                  onValueChange={(value) => handleFilterChange("deliveryTime", value)}
                  max={60}
                  step={5}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>{localFilters.deliveryTime?.[0] || 0} min</span>
                  <span>{localFilters.deliveryTime?.[1] || 60} min</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Rating */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Minimum Rating</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Slider
                  value={localFilters.rating || [0]}
                  onValueChange={(value) => handleFilterChange("rating", value)}
                  max={5}
                  step={0.5}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Any rating</span>
                  <span>{localFilters.rating?.[0] || 0}+ stars</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-6 border-t">
          <Button variant="outline" onClick={handleClearFilters} className="flex-1 bg-transparent">
            Clear All
          </Button>
          <Button onClick={handleApplyFilters} className="flex-1">
            Apply Filters
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
