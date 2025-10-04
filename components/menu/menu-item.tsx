"use client"

import { useState } from "react"
import Image from "next/image"
import { Plus } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MenuItemModal } from "@/components/menu/menu-item-modal"
import { useCartStore } from "@/lib/store/cart"
import { formatPrice } from "@/lib/utils"
import { cn } from "@/lib/utils"

interface MenuItemProps {
  item: {
    id: string
    name: string
    description: string | null
    price: number
    priceCents: number
    imageUrl: string | null
    isPopular: boolean
    category: {
      id: string
      name: string
      description: string | null
    } | null
  }
  restaurantId: string
  restaurantName: string
  className?: string
}

export function MenuItem({ item, restaurantId, restaurantName, className }: MenuItemProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isAdding, setIsAdding] = useState(false)
  const addItem = useCartStore((state) => state.addItem)

  const handleQuickAdd = async () => {
    setIsAdding(true)

    addItem({
      menuItemId: item.id,
      restaurantId,
      restaurantName,
      name: item.name,
      price: item.price,
      priceCents: item.priceCents,
      imageUrl: item.imageUrl,
      quantity: 1,
    })

    // Simulate API call
    setTimeout(() => {
      setIsAdding(false)
    }, 300)
  }

  const handleCustomize = () => {
    setIsModalOpen(true)
  }

  return (
    <>
      <Card className={cn("group hover:shadow-md transition-shadow", className)}>
        <CardContent className="p-0">
          <div className="flex gap-4 p-4">
            <div className="flex-1 space-y-2">
              <div className="flex items-start gap-2">
                <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {item.name}
                </h4>
                {item.isPopular && (
                  <Badge
                    variant="secondary"
                    className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
                  >
                    Popular
                  </Badge>
                )}
              </div>

              {item.description && <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>}

              <div className="flex items-center justify-between">
                <span className="font-semibold text-foreground">{formatPrice(item.priceCents)}</span>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={handleCustomize}>
                    Customize
                  </Button>
                  <Button size="sm" onClick={handleQuickAdd} disabled={isAdding}>
                    {isAdding ? (
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    ) : (
                      <>
                        <Plus className="h-3 w-3 mr-1" />
                        Add
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>

            {item.imageUrl && (
              <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg">
                <Image
                  src={item.imageUrl || "/placeholder.svg"}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <MenuItemModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        item={item}
        restaurantId={restaurantId}
        restaurantName={restaurantName}
      />
    </>
  )
}
