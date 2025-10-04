"use client"

import { useState } from "react"
import Image from "next/image"
import { X, Plus, Minus } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { useCartStore } from "@/lib/store/cart"
import { formatPrice } from "@/lib/utils"

interface MenuItemModalProps {
  isOpen: boolean
  onClose: () => void
  item: {
    id: string
    name: string
    description: string | null
    price: number
    priceCents: number
    imageUrl: string | null
    isPopular: boolean
  }
  restaurantId: string
  restaurantName: string
}

export function MenuItemModal({ isOpen, onClose, item, restaurantId, restaurantName }: MenuItemModalProps) {
  const [quantity, setQuantity] = useState(1)
  const [notes, setNotes] = useState("")
  const [isAdding, setIsAdding] = useState(false)
  const addItem = useCartStore((state) => state.addItem)

  const totalPrice = item.priceCents * quantity

  const handleAddToCart = async () => {
    setIsAdding(true)

    addItem({
      menuItemId: item.id,
      restaurantId,
      restaurantName,
      name: item.name,
      price: item.price,
      priceCents: item.priceCents,
      imageUrl: item.imageUrl,
      quantity,
      notes: notes.trim() || undefined,
    })

    // Simulate API call
    setTimeout(() => {
      setIsAdding(false)
      onClose()
      // Reset form
      setQuantity(1)
      setNotes("")
    }, 300)
  }

  const incrementQuantity = () => setQuantity((prev) => prev + 1)
  const decrementQuantity = () => setQuantity((prev) => Math.max(1, prev - 1))

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>{item.name}</span>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {item.imageUrl && (
            <div className="relative h-48 w-full overflow-hidden rounded-lg">
              <Image src={item.imageUrl || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
            </div>
          )}

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-lg">{item.name}</h3>
              {item.isPopular && (
                <Badge
                  variant="secondary"
                  className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
                >
                  Popular
                </Badge>
              )}
            </div>

            {item.description && <p className="text-muted-foreground">{item.description}</p>}

            <p className="font-semibold text-lg">{formatPrice(item.priceCents)}</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Special Instructions</label>
              <Textarea
                placeholder="Any special requests or modifications..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm" onClick={decrementQuantity} disabled={quantity <= 1}>
                  <Minus className="h-3 w-3" />
                </Button>
                <span className="font-medium w-8 text-center">{quantity}</span>
                <Button variant="outline" size="sm" onClick={incrementQuantity}>
                  <Plus className="h-3 w-3" />
                </Button>
              </div>

              <Button onClick={handleAddToCart} disabled={isAdding} className="min-w-[120px]">
                {isAdding ? (
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                ) : (
                  `Add ${formatPrice(totalPrice)}`
                )}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
