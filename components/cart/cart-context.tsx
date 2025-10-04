"use client"

import type React from "react"
import { createContext, useContext, useReducer, useEffect } from "react"

interface CartItem {
  id: string
  menuItemId: string
  name: string
  price: number
  quantity: number
  specialInstructions?: string
  options?: Array<{
    optionId: string
    valueId: string
    name: string
    value: string
    priceAdjustment: number
  }>
}

interface CartState {
  items: CartItem[]
  restaurantId: string | null
  isOpen: boolean
  subtotal: number
  itemCount: number
}

type CartAction =
  | { type: "ADD_ITEM"; payload: { item: any; restaurantId: string } }
  | { type: "REMOVE_ITEM"; payload: { itemId: string } }
  | { type: "UPDATE_QUANTITY"; payload: { itemId: string; quantity: number } }
  | { type: "CLEAR_CART" }
  | { type: "TOGGLE_CART" }
  | { type: "OPEN_CART" }
  | { type: "CLOSE_CART" }

const CartContext = createContext<{
  state: CartState
  dispatch: React.Dispatch<CartAction>
} | null>(null)

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const { item, restaurantId } = action.payload

      // If adding from different restaurant, clear cart
      if (state.restaurantId && state.restaurantId !== restaurantId) {
        return {
          ...state,
          items: [
            {
              id: crypto.randomUUID(),
              menuItemId: item.id,
              name: item.name,
              price: Number.parseFloat(item.price),
              quantity: 1,
            },
          ],
          restaurantId,
          isOpen: true,
          subtotal: Number.parseFloat(item.price),
          itemCount: 1,
        }
      }

      // Check if item already exists
      const existingItemIndex = state.items.findIndex((cartItem) => cartItem.menuItemId === item.id)

      let newItems: CartItem[]
      if (existingItemIndex >= 0) {
        // Update quantity of existing item
        newItems = state.items.map((cartItem, index) =>
          index === existingItemIndex ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem,
        )
      } else {
        // Add new item
        newItems = [
          ...state.items,
          {
            id: crypto.randomUUID(),
            menuItemId: item.id,
            name: item.name,
            price: Number.parseFloat(item.price),
            quantity: 1,
          },
        ]
      }

      const subtotal = newItems.reduce((sum, cartItem) => sum + cartItem.price * cartItem.quantity, 0)
      const itemCount = newItems.reduce((sum, cartItem) => sum + cartItem.quantity, 0)

      return {
        ...state,
        items: newItems,
        restaurantId: restaurantId,
        isOpen: true,
        subtotal,
        itemCount,
      }
    }

    case "REMOVE_ITEM": {
      const newItems = state.items.filter((item) => item.id !== action.payload.itemId)
      const subtotal = newItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
      const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0)

      return {
        ...state,
        items: newItems,
        subtotal,
        itemCount,
        restaurantId: newItems.length === 0 ? null : state.restaurantId,
      }
    }

    case "UPDATE_QUANTITY": {
      const { itemId, quantity } = action.payload

      if (quantity <= 0) {
        return cartReducer(state, { type: "REMOVE_ITEM", payload: { itemId } })
      }

      const newItems = state.items.map((item) => (item.id === itemId ? { ...item, quantity } : item))
      const subtotal = newItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
      const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0)

      return {
        ...state,
        items: newItems,
        subtotal,
        itemCount,
      }
    }

    case "CLEAR_CART":
      return {
        ...state,
        items: [],
        restaurantId: null,
        subtotal: 0,
        itemCount: 0,
      }

    case "TOGGLE_CART":
      return {
        ...state,
        isOpen: !state.isOpen,
      }

    case "OPEN_CART":
      return {
        ...state,
        isOpen: true,
      }

    case "CLOSE_CART":
      return {
        ...state,
        isOpen: false,
      }

    default:
      return state
  }
}

export function CartProvider({ children, restaurantId }: { children: React.ReactNode; restaurantId?: string }) {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    restaurantId: restaurantId || null,
    isOpen: false,
    subtotal: 0,
    itemCount: 0,
  })

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("eatzhub-cart")
    if (savedCart) {
      try {
        const cartData = JSON.parse(savedCart)
        // You could dispatch actions to restore the cart state here
      } catch (error) {
        console.error("Failed to load cart from localStorage:", error)
      }
    }
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("eatzhub-cart", JSON.stringify(state))
  }, [state])

  return <CartContext.Provider value={{ state, dispatch }}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
