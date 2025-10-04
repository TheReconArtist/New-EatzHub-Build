import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { AdminDashboardClient } from "@/components/admin/admin-dashboard-client"

export default async function AdminDashboard() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  // Get user profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  if (!profile || profile.user_type !== "admin") {
    redirect("/")
  }

  // Get platform statistics for last 30 days
  const thirtyDaysAgo = new Date()
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

  const [{ count: totalRestaurants }, { data: ordersLast30Days }, { data: allOrders }] = await Promise.all([
    supabase.from("restaurants").select("*", { count: "exact", head: true }),
    supabase.from("orders").select("*").gte("created_at", thirtyDaysAgo.toISOString()),
    supabase.from("orders").select("*"),
  ])

  // Calculate metrics
  const orders30d = ordersLast30Days?.length || 0
  const salesVolume30d =
    ordersLast30Days?.reduce((sum, order) => sum + Number.parseFloat(order.total_amount || "0"), 0) || 0
  const deliveryFee30d =
    ordersLast30Days?.reduce((sum, order) => sum + Number.parseFloat(order.delivery_fee || "0"), 0) || 0
  const staticFee30d = 0 // EatzHub has no static fees
  const dynamicFee30d =
    ordersLast30Days?.reduce((sum, order) => {
      const orderTotal = Number.parseFloat(order.total_amount || "0")
      return sum + orderTotal * 0.15 // 15% commission
    }, 0) || 0
  const totalFee30d = deliveryFee30d + staticFee30d + dynamicFee30d

  // Mock views data (would come from analytics in production)
  const views = 85218

  const metrics = {
    orders30d,
    salesVolume30d,
    totalRestaurants: totalRestaurants || 0,
    views,
    deliveryFee30d,
    staticFee30d,
    dynamicFee30d,
    totalFee30d,
  }

  return <AdminDashboardClient metrics={metrics} profile={profile} />
}
