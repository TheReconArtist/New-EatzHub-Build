"use client"

import { MenuItem } from "@/components/menu/menu-item"

interface MenuSectionProps {
  title: string
  restaurantId: string
  restaurantName: string
  items: Array<{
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
  }>
}

export function MenuSection({ title, restaurantId, restaurantName, items }: MenuSectionProps) {
  return (
    <div className="space-y-4">
      <div className="border-b pb-2">
        <h3 className="text-xl font-semibold text-foreground">{title}</h3>
      </div>
      <div className="space-y-4">
        {items.map((item) => (
          <MenuItem key={item.id} item={item} restaurantId={restaurantId} restaurantName={restaurantName} />
        ))}
      </div>
    </div>
  )
}
