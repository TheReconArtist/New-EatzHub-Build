"use client"

import { Button } from "@/components/ui/button"
import { Plus, Minus } from "lucide-react"
import { useCart } from "./cart-context"

interface AddToCartButtonProps {
  item: any
}

export function AddToCartButton({ item }: AddToCartButtonProps) {
  const { state, dispatch } = useCart()

  const cartItem = state.items.find((cartItem) => cartItem.menuItemId === item.id)
  const quantity = cartItem?.quantity || 0

  const handleAdd = () => {
    dispatch({
      type: "ADD_ITEM",
      payload: { item, restaurantId: item.restaurant_id },
    })
  }

  const handleRemove = () => {
    if (cartItem) {
      dispatch({
        type: "UPDATE_QUANTITY",
        payload: { itemId: cartItem.id, quantity: quantity - 1 },
      })
    }
  }

  if (quantity === 0) {
    return (
      <Button onClick={handleAdd} className="w-full">
        <Plus className="h-4 w-4 mr-2" />
        Add to Cart
      </Button>
    )
  }

  return (
    <div className="flex items-center gap-3">
      <Button variant="outline" size="sm" onClick={handleRemove}>
        <Minus className="h-4 w-4" />
      </Button>
      <span className="font-medium min-w-[2rem] text-center">{quantity}</span>
      <Button variant="outline" size="sm" onClick={handleAdd}>
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  )
}
