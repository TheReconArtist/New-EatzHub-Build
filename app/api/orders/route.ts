import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()

    // Get authenticated user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const {
      restaurantId,
      items,
      deliveryMethod,
      deliveryAddress,
      paymentMethod,
      subtotal,
      tax,
      deliveryFee,
      serviceFee,
      total,
      specialInstructions,
    } = body

    // Generate order number
    const orderNumber = `EH${Date.now().toString().slice(-8)}`

    // Create order
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert({
        customer_id: user.id,
        restaurant_id: restaurantId,
        order_number: orderNumber,
        status: "pending",
        subtotal: subtotal / 100, // Convert cents to dollars
        delivery_fee: deliveryFee / 100,
        service_fee: serviceFee / 100,
        tax_amount: tax / 100,
        total_amount: total / 100,
        delivery_instructions: specialInstructions,
        payment_method: paymentMethod,
        payment_status: paymentMethod === "cash" ? "pending" : "paid",
        estimated_delivery_time: new Date(Date.now() + 30 * 60 * 1000), // 30 minutes from now
      })
      .select()
      .single()

    if (orderError) {
      console.error("Order creation error:", orderError)
      return NextResponse.json({ error: "Failed to create order" }, { status: 500 })
    }

    // Create order items
    const orderItems = items.map((item: any) => ({
      order_id: order.id,
      menu_item_id: item.menuItemId,
      quantity: item.quantity,
      unit_price: item.priceCents / 100,
      total_price: (item.priceCents * item.quantity) / 100,
      special_instructions: item.notes || null,
    }))

    const { error: itemsError } = await supabase.from("order_items").insert(orderItems)

    if (itemsError) {
      console.error("Order items creation error:", itemsError)
      // Rollback order creation
      await supabase.from("orders").delete().eq("id", order.id)
      return NextResponse.json({ error: "Failed to create order items" }, { status: 500 })
    }

    // Create initial status history entry
    await supabase.from("order_status_history").insert({
      order_id: order.id,
      status: "pending",
      notes: "Order placed successfully",
      changed_by: user.id,
    })

    return NextResponse.json({
      success: true,
      order: {
        id: order.id,
        orderNumber: order.order_number,
        status: order.status,
        total: order.total_amount,
        estimatedDelivery: order.estimated_delivery_time,
      },
    })
  } catch (error) {
    console.error("Order processing error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()

    // Get authenticated user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status")
    const restaurantId = searchParams.get("restaurantId")

    let query = supabase
      .from("orders")
      .select(`
        *,
        restaurants (name, image_url),
        order_items (
          *,
          menu_items (name, image_url)
        )
      `)
      .eq("customer_id", user.id)
      .order("created_at", { ascending: false })

    if (status) {
      query = query.eq("status", status)
    }

    if (restaurantId) {
      query = query.eq("restaurant_id", restaurantId)
    }

    const { data: orders, error } = await query

    if (error) {
      console.error("Orders fetch error:", error)
      return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 })
    }

    return NextResponse.json({ orders })
  } catch (error) {
    console.error("Orders API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
