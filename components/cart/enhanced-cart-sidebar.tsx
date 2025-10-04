"use client"

import { useState } from "react"
import { useCart } from "./cart-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { ScrollArea } from "@/components/ui/scroll-area"
import { ShoppingCart, Plus, Minus, Trash2, Tag, Clock, Truck } from "lucide-react"
import { cn } from "@/lib/utils"

export function EnhancedCartSidebar() {
  const { state, dispatch } = useCart()
  const [promoCode, setPromoCode] = useState("")
  const [specialInstructions, setSpecialInstructions] = useState("")
  const [isPromoApplied, setIsPromoApplied] = useState(false)

  const deliveryFee = 2.99
  const serviceFee = state.subtotal * 0.05 // 5% service fee
  const tax = (state.subtotal + serviceFee) * 0.0875 // 8.75% tax
  const discount = isPromoApplied ? state.subtotal * 0.1 : 0 // 10% discount if promo applied
  const total = state.subtotal + deliveryFee + serviceFee + tax - discount

  const handleApplyPromo = () => {
    if (promoCode.toLowerCase() === "welcome10") {
      setIsPromoApplied(true)
    }
  }

  const handleCheckout = () => {
    // Implement checkout logic
    console.log("Proceeding to checkout...")
  }

  return (
    <Sheet open={state.isOpen} onOpenChange={(open) => dispatch({ type: open ? "OPEN_CART" : "CLOSE_CART" })}>
      <SheetTrigger asChild>
        <Button
          className={cn(
            "fixed bottom-4 right-4 z-50 h-14 px-6 rounded-full shadow-lg",
            state.itemCount > 0 ? "animate-pulse" : "",
          )}
          disabled={state.itemCount === 0}
        >
          <ShoppingCart className="h-5 w-5 mr-2" />
          <span className="font-medium">
            {state.itemCount > 0 ? `${state.itemCount} items • $${state.subtotal.toFixed(2)}` : "Cart"}
          </span>
        </Button>
      </SheetTrigger>

      <SheetContent className="w-full sm:max-w-lg p-0 flex flex-col">
        <SheetHeader className="p-6 pb-4">
          <SheetTitle className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            Your Order ({state.itemCount} items)
          </SheetTitle>
        </SheetHeader>

        {state.items.length === 0 ? (
          <div className="flex-1 flex items-center justify-center p-6">
            <div className="text-center">
              <ShoppingCart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">Your cart is empty</h3>
              <p className="text-muted-foreground">Add some delicious items to get started!</p>
            </div>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 px-6">
              <div className="space-y-4">
                {state.items.map((item) => (
                  <Card key={item.id} className="border-0 shadow-sm">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <h4 className="font-medium text-sm">{item.name}</h4>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                          onClick={() => dispatch({ type: "REMOVE_ITEM", payload: { itemId: item.id } })}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8 w-8 p-0 bg-transparent"
                            onClick={() =>
                              dispatch({
                                type: "UPDATE_QUANTITY",
                                payload: { itemId: item.id, quantity: item.quantity - 1 },
                              })
                            }
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8 w-8 p-0 bg-transparent"
                            onClick={() =>
                              dispatch({
                                type: "UPDATE_QUANTITY",
                                payload: { itemId: item.id, quantity: item.quantity + 1 },
                              })
                            }
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                        <div className="text-sm font-medium">${(item.price * item.quantity).toFixed(2)}</div>
                      </div>

                      {item.specialInstructions && (
                        <p className="text-xs text-muted-foreground mt-2 italic">Note: {item.specialInstructions}</p>
                      )}
                    </CardContent>
                  </Card>
                ))}

                {/* Special Instructions */}
                <Card className="border-0 shadow-sm">
                  <CardContent className="p-4">
                    <h4 className="font-medium text-sm mb-2">Special Instructions</h4>
                    <Textarea
                      placeholder="Any special requests for your order?"
                      value={specialInstructions}
                      onChange={(e) => setSpecialInstructions(e.target.value)}
                      className="min-h-[60px] text-sm"
                    />
                  </CardContent>
                </Card>

                {/* Promo Code */}
                <Card className="border-0 shadow-sm">
                  <CardContent className="p-4">
                    <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                      <Tag className="h-4 w-4" />
                      Promo Code
                    </h4>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Enter promo code"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        className="text-sm"
                        disabled={isPromoApplied}
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleApplyPromo}
                        disabled={isPromoApplied || !promoCode}
                      >
                        Apply
                      </Button>
                    </div>
                    {isPromoApplied && (
                      <Badge variant="secondary" className="mt-2 text-xs">
                        WELCOME10 applied - 10% off!
                      </Badge>
                    )}
                  </CardContent>
                </Card>
              </div>
            </ScrollArea>

            {/* Order Summary */}
            <div className="border-t p-6 space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${state.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="flex items-center gap-1">
                    <Truck className="h-3 w-3" />
                    Delivery Fee
                  </span>
                  <span>${deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Service Fee</span>
                  <span>${serviceFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                <Separator />
                <div className="flex justify-between font-medium text-base">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                <span>Estimated delivery: 25-35 min</span>
              </div>

              <Button className="w-full h-12 text-base font-medium" onClick={handleCheckout}>
                Proceed to Checkout • ${total.toFixed(2)}
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
