import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const cookieStore = await cookies()
    const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options))
        },
      },
    })

    // Fetch active orders with restaurant and customer details
    const { data: orders, error } = await supabase
      .from("orders")
      .select(`
        *,
        restaurant:restaurants(id, name, address),
        customer:profiles(id, full_name, phone)
      `)
      .in("status", ["pending", "confirmed", "preparing", "ready", "picked_up", "in_transit"])
      .order("created_at", { ascending: false })

    if (error) throw error

    return NextResponse.json({ orders: orders || [] })
  } catch (error) {
    console.error("[v0] Error fetching live orders:", error)
    return NextResponse.json({ orders: [] }, { status: 500 })
  }
}
