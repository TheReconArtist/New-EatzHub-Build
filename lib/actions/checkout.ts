"use server"

import { createServerClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"
import Stripe from "stripe"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-12-18.acacia",
})

export async function createCheckoutSession(cartItems: any[], deliveryAddress: string) {
  try {
    const supabase = await createServerClient()

    // Get current user
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser()

    if (userError || !user) {
      return { error: "You must be logged in to checkout" }
    }

    // Calculate total
    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

    // Create order in database
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert({
        user_id: user.id,
        restaurant_id: cartItems[0].restaurant_id,
        total_amount: total,
        delivery_address: deliveryAddress,
        status: "pending",
        payment_status: "pending",
        order_number: `EH-${Date.now().toString(36).toUpperCase()}`,
      })
      .select()
      .single()

    if (orderError || !order) {
      console.error("Order creation error:", orderError)
      return { error: "Failed to create order" }
    }

    // Create order items
    const orderItems = cartItems.map((item) => ({
      order_id: order.id,
      menu_item_id: item.id,
      quantity: item.quantity,
      price: item.price,
    }))

    const { error: itemsError } = await supabase.from("order_items").insert(orderItems)

    if (itemsError) {
      console.error("Order items error:", itemsError)
      // Rollback order
      await supabase.from("orders").delete().eq("id", order.id)
      return { error: "Failed to create order items" }
    }

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: cartItems.map((item) => ({
        price_data: {
          currency: "usd",
          product_data: {
            name: item.name,
            description: item.description || undefined,
          },
          unit_amount: Math.round(item.price * 100),
        },
        quantity: item.quantity,
      })),
      mode: "payment",
      success_url: `${process.env.NEXT_PUBLIC_URL}/order-confirmation?order_id=${order.id}`,
      cancel_url: `${process.env.NEXT_PUBLIC_URL}/checkout?cancelled=true`,
      metadata: {
        order_id: order.id,
      },
    })

    return { sessionId: session.id, orderId: order.id }
  } catch (error) {
    console.error("Checkout error:", error)
    return { error: "Failed to create checkout session" }
  }
}

export async function updateOrderPaymentStatus(orderId: string, status: "paid" | "failed") {
  try {
    const supabase = await createServerClient()

    const { error } = await supabase
      .from("orders")
      .update({
        payment_status: status,
        status: status === "paid" ? "confirmed" : "cancelled",
      })
      .eq("id", orderId)

    if (error) {
      console.error("Payment status update error:", error)
      return { error: "Failed to update payment status" }
    }

    revalidatePath("/orders")
    return { success: true }
  } catch (error) {
    console.error("Payment status error:", error)
    return { error: "Failed to update payment status" }
  }
}
