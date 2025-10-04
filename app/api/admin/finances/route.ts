import { createServerClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const period = searchParams.get("period") || "30d"

    const supabase = await createServerClient()

    // Calculate date range based on period
    const now = new Date()
    const startDate = new Date()

    switch (period) {
      case "7d":
        startDate.setDate(now.getDate() - 7)
        break
      case "30d":
        startDate.setDate(now.getDate() - 30)
        break
      case "90d":
        startDate.setDate(now.getDate() - 90)
        break
      case "1y":
        startDate.setFullYear(now.getFullYear() - 1)
        break
    }

    // Fetch orders within the period
    const { data: orders, error } = await supabase
      .from("orders")
      .select("total, delivery_fee, platform_fee, status")
      .gte("created_at", startDate.toISOString())

    if (error) throw error

    // Calculate metrics
    const total_revenue = orders?.reduce((sum, order) => sum + (order.total || 0), 0) || 0
    const platform_fees = orders?.reduce((sum, order) => sum + (order.platform_fee || 0), 0) || 0
    const delivery_fees = orders?.reduce((sum, order) => sum + (order.delivery_fee || 0), 0) || 0

    const restaurant_payouts = total_revenue - platform_fees - delivery_fees
    const driver_payouts = delivery_fees
    const pending_settlements =
      orders?.filter((o) => o.status === "pending").reduce((sum, order) => sum + (order.total || 0), 0) || 0

    const metrics = {
      total_revenue,
      platform_fees,
      restaurant_payouts,
      driver_payouts,
      pending_settlements,
      revenue_growth: 12.5, // Mock growth percentage
    }

    return NextResponse.json({ metrics })
  } catch (error) {
    console.error("Error fetching financial metrics:", error)
    return NextResponse.json({ error: "Failed to fetch financial metrics" }, { status: 500 })
  }
}
