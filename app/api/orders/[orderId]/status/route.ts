import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

export async function PATCH(request: NextRequest, { params }: { params: { orderId: string } }) {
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

    const { status, notes } = await request.json()
    const orderId = params.orderId

    // Verify user has permission to update this order
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .select(`
        *,
        restaurants (owner_id)
      `)
      .eq("id", orderId)
      .single()

    if (orderError || !order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 })
    }

    // Check if user is customer, restaurant owner, or admin
    const canUpdate =
      order.customer_id === user.id || order.restaurants?.owner_id === user.id || order.delivery_driver_id === user.id

    if (!canUpdate) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    // Update order status
    const { error: updateError } = await supabase
      .from("orders")
      .update({
        status,
        updated_at: new Date().toISOString(),
      })
      .eq("id", orderId)

    if (updateError) {
      console.error("Status update error:", updateError)
      return NextResponse.json({ error: "Failed to update status" }, { status: 500 })
    }

    // Add status history entry
    await supabase.from("order_status_history").insert({
      order_id: orderId,
      status,
      notes: notes || `Status updated to ${status}`,
      changed_by: user.id,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Status update error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
