"use server"
import { revalidatePath } from "next/cache"

export async function createOrder(orderData: {
  restaurantId: string
  items: any[]
  deliveryMethod: string
  deliveryAddress?: any
  paymentMethod: string
  subtotal: number
  tax: number
  deliveryFee: number
  serviceFee: number
  total: number
  specialInstructions?: string
}) {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(orderData),
    })

    if (!response.ok) {
      throw new Error("Failed to create order")
    }

    const result = await response.json()
    revalidatePath("/orders")
    return result
  } catch (error) {
    console.error("Create order error:", error)
    throw error
  }
}

export async function updateOrderStatus(orderId: string, status: string, notes?: string) {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/orders/${orderId}/status`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status, notes }),
    })

    if (!response.ok) {
      throw new Error("Failed to update order status")
    }

    revalidatePath("/orders")
    revalidatePath("/dashboard")
    return await response.json()
  } catch (error) {
    console.error("Update order status error:", error)
    throw error
  }
}

export async function getOrderById(orderId: string) {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/orders/${orderId}`)

    if (!response.ok) {
      throw new Error("Failed to fetch order")
    }

    const result = await response.json()
    return result.order
  } catch (error) {
    console.error("Get order error:", error)
    throw error
  }
}

export async function getUserOrders(status?: string) {
  try {
    const url = new URL(`${process.env.NEXT_PUBLIC_APP_URL}/api/orders`)
    if (status) {
      url.searchParams.set("status", status)
    }

    const response = await fetch(url.toString())

    if (!response.ok) {
      throw new Error("Failed to fetch orders")
    }

    const result = await response.json()
    return result.orders
  } catch (error) {
    console.error("Get orders error:", error)
    throw error
  }
}
