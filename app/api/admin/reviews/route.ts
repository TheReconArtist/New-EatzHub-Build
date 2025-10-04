import { createServerClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const rating = searchParams.get("rating")

    const supabase = await createServerClient()

    let query = supabase.from("reviews").select("*").order("created_at", { ascending: false })

    if (rating && rating !== "all") {
      query = query.eq("rating", Number.parseInt(rating))
    }

    const { data: reviews, error } = await query

    if (error) throw error

    return NextResponse.json({ reviews })
  } catch (error) {
    console.error("Error fetching reviews:", error)
    return NextResponse.json({ error: "Failed to fetch reviews" }, { status: 500 })
  }
}
