"use client"

import { useState } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AddToCartButton } from "@/components/cart/add-to-cart-button"
import { Leaf, Flame, Wheat } from "lucide-react"
import { cn } from "@/lib/utils"

interface MenuSectionProps {
  category: {
    id: string
    name: string
    description?: string
    menu_items: Array<{
      id: string
      name: string
      description?: string
      price: string
      image_url?: string
      is_available: boolean
      is_vegetarian: boolean
      is_vegan: boolean
      is_gluten_free: boolean
      is_spicy: boolean
      calories?: number
      allergens?: string[]
    }>
  }
}

export function MenuSection({ category }: MenuSectionProps) {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set())

  const toggleItemExpansion = (itemId: string) => {
    const newExpanded = new Set(expandedItems)
    if (newExpanded.has(itemId)) {
      newExpanded.delete(itemId)
    } else {
      newExpanded.add(itemId)
    }
    setExpandedItems(newExpanded)
  }

  const availableItems = category.menu_items.filter((item) => item.is_available)

  if (availableItems.length === 0) {
    return null
  }

  return (
    <div className="space-y-6">
      <div className="sticky top-0 bg-background/95 backdrop-blur py-4 z-10 border-b">
        <h2 className="text-2xl font-bold text-foreground">{category.name}</h2>
        {category.description && <p className="text-muted-foreground mt-1">{category.description}</p>}
      </div>

      <div className="grid gap-4">
        {availableItems.map((item) => {
          const isExpanded = expandedItems.has(item.id)
          const hasLongDescription = item.description && item.description.length > 100

          return (
            <Card key={item.id} className="overflow-hidden hover:shadow-md transition-shadow">
              <CardContent className="p-0">
                <div className="flex">
                  <div className="flex-1 p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-lg font-semibold text-foreground pr-4">{item.name}</h3>
                      <div className="text-lg font-bold text-primary flex-shrink-0">
                        ${Number.parseFloat(item.price).toFixed(2)}
                      </div>
                    </div>

                    {item.description && (
                      <div className="mb-4">
                        <p
                          className={cn(
                            "text-muted-foreground text-sm",
                            !isExpanded && hasLongDescription && "line-clamp-2",
                          )}
                        >
                          {item.description}
                        </p>
                        {hasLongDescription && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="p-0 h-auto text-primary hover:bg-transparent"
                            onClick={() => toggleItemExpansion(item.id)}
                          >
                            {isExpanded ? "Show less" : "Show more"}
                          </Button>
                        )}
                      </div>
                    )}

                    {/* Dietary & Allergen Info */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {item.is_vegetarian && (
                        <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                          <Leaf className="h-3 w-3 mr-1" />
                          Vegetarian
                        </Badge>
                      )}
                      {item.is_vegan && (
                        <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                          <Leaf className="h-3 w-3 mr-1" />
                          Vegan
                        </Badge>
                      )}
                      {item.is_gluten_free && (
                        <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                          <Wheat className="h-3 w-3 mr-1" />
                          Gluten Free
                        </Badge>
                      )}
                      {item.is_spicy && (
                        <Badge variant="outline" className="text-xs bg-red-50 text-red-700 border-red-200">
                          <Flame className="h-3 w-3 mr-1" />
                          Spicy
                        </Badge>
                      )}
                      {item.calories && (
                        <Badge variant="outline" className="text-xs">
                          {item.calories} cal
                        </Badge>
                      )}
                    </div>

                    {/* Allergen Warning */}
                    {item.allergens && item.allergens.length > 0 && (
                      <p className="text-xs text-muted-foreground mb-4">Contains: {item.allergens.join(", ")}</p>
                    )}

                    <AddToCartButton item={item} />
                  </div>

                  {/* Item Image */}
                  {item.image_url && (
                    <div className="w-32 h-32 flex-shrink-0">
                      <div className="relative h-full w-full">
                        <Image
                          src={item.image_url || "/placeholder.svg"}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
