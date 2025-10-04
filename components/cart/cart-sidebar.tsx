"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"
import { ShoppingCart, Plus, Minus, Trash2 } from "lucide-react"
import { useCart } from "./cart-context"
import Link from "next/link"

export function CartSidebar() {
  const { state, dispatch } = useCart()

  const handleUpdateQuantity = (itemId: string, quantity: number) => {
    dispatch({
      type: "UPDATE_QUANTITY",
      payload: { itemId, quantity },
    })
  }

  const handleRemoveItem = (itemId: string) => {
    dispatch({
      type: "REMOVE_ITEM",
      payload: { itemId },
    })
  }

  const handleClearCart = () => {
    dispatch({ type: "CLEAR_CART" })
  }

  if (state.itemCount === 0) {
    return null
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Sheet open={state.isOpen} onOpenChange={(open) => dispatch({ type: open ? "OPEN_CART" : "CLOSE_CART" })}>
        <SheetTrigger asChild>
          <Button size="lg" className="rounded-full shadow-lg">
            <ShoppingCart className="h-5 w-5 mr-2" />
            <span className="font-medium">{state.itemCount}</span>
            <Separator orientation="vertical" className="mx-2 h-6" />
            <span className="font-bold">${state.subtotal.toFixed(2)}</span>
          </Button>
        </SheetTrigger>
        <SheetContent className="w-full sm:max-w-lg">
          <SheetHeader>
            <SheetTitle>Your Order</SheetTitle>
          </SheetHeader>

          <div className="flex flex-col h-full">
            <div className="flex-1 overflow-y-auto py-4">
              <div className="space-y-4">
                {state.items.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <h4 className="font-medium">{item.name}</h4>
                          <p className="text-sm text-muted-foreground">${item.price.toFixed(2)} each</p>
                          {item.specialInstructions && (
                            <p className="text-xs text-muted-foreground mt-1">Note: {item.specialInstructions}</p>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="font-medium min-w-[2rem] text-center">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleRemoveItem(item.id)}>
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>

                      <div className="flex justify-between items-center mt-2">
                        <span className="text-sm text-muted-foreground">Subtotal</span>
                        <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="border-t pt-4 space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${state.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span>$2.99</span>
                </div>
                <div className="flex justify-between">
                  <span>Service Fee</span>
                  <span>$1.50</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>${(state.subtotal * 0.08).toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>${(state.subtotal + 2.99 + 1.5 + state.subtotal * 0.08).toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-2">
                <Button asChild className="w-full" size="lg">
                  <Link href="/checkout">Proceed to Checkout</Link>
                </Button>
                <Button variant="outline" onClick={handleClearCart} className="w-full bg-transparent">
                  Clear Cart
                </Button>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}
