"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface CartItem {
  id: string
  menuItemId: string
  restaurantId: string
  restaurantName: string
  name: string
  price: number
  priceCents: number
  imageUrl: string | null
  quantity: number
  notes?: string
  options?: Array<{
    id: string
    name: string
    priceDelta: number
  }>
}

interface CartState {
  items: CartItem[]
  restaurantId: string | null
  addItem: (item: Omit<CartItem, "id">) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  getTotalItems: () => number
  getTotalPrice: () => number
  getSubtotal: () => number
  getTax: () => number
  getDeliveryFee: () => number
  getServiceFee: () => number
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      restaurantId: null,

      addItem: (newItem) => {
        const state = get()

        // Check if adding from different restaurant
        if (state.restaurantId && state.restaurantId !== newItem.restaurantId) {
          // Clear cart and start fresh with new restaurant
          set({
            items: [],
            restaurantId: newItem.restaurantId,
          })
        }

        const existingItemIndex = state.items.findIndex(
          (item) =>
            item.menuItemId === newItem.menuItemId &&
            JSON.stringify(item.options) === JSON.stringify(newItem.options) &&
            item.notes === newItem.notes,
        )

        if (existingItemIndex >= 0) {
          // Update existing item quantity
          const updatedItems = [...state.items]
          updatedItems[existingItemIndex].quantity += newItem.quantity
          set({ items: updatedItems })
        } else {
          // Add new item
          const cartItem: CartItem = {
            ...newItem,
            id: `${newItem.menuItemId}-${Date.now()}-${Math.random()}`,
          }
          set({
            items: [...state.items, cartItem],
            restaurantId: newItem.restaurantId,
          })
        }
      },

      removeItem: (id) => {
        const state = get()
        const updatedItems = state.items.filter((item) => item.id !== id)
        set({
          items: updatedItems,
          restaurantId: updatedItems.length > 0 ? state.restaurantId : null,
        })
      },

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id)
          return
        }

        const state = get()
        const updatedItems = state.items.map((item) => (item.id === id ? { ...item, quantity } : item))
        set({ items: updatedItems })
      },

      clearCart: () => {
        set({ items: [], restaurantId: null })
      },

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0)
      },

      getSubtotal: () => {
        const state = get()
        return state.items.reduce((total, item) => {
          const optionsPrice = item.options?.reduce((sum, option) => sum + option.priceDelta, 0) || 0
          return total + (item.priceCents + optionsPrice) * item.quantity
        }, 0)
      },

      getTax: () => {
        const subtotal = get().getSubtotal()
        return Math.round(subtotal * 0.0875) // 8.75% tax rate
      },

      getDeliveryFee: () => {
        const state = get()
        return state.items.length > 0 ? 299 : 0 // $2.99 delivery fee
      },

      getServiceFee: () => {
        const subtotal = get().getSubtotal()
        return Math.round(subtotal * 0.03) // 3% service fee
      },

      getTotalPrice: () => {
        const state = get()
        return state.getSubtotal() + state.getTax() + state.getDeliveryFee() + state.getServiceFee()
      },
    }),
    {
      name: "eatzhub-cart",
    },
  ),
)
