import { type NextRequest, NextResponse } from "next/server"
import restaurantsData from "@/data/restaurants.json"

// Simulate network delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export async function GET(request: NextRequest) {
  await delay(500) // Simulate network latency

  const searchParams = request.nextUrl.searchParams
  const addr = searchParams.get("addr")
  const cuisine = searchParams.get("cuisine")
  const open = searchParams.get("open")
  const rating = searchParams.get("rating")
  const deliveryTime = searchParams.get("deliveryTime")

  let filtered = [...restaurantsData]

  // Filter by address (simple contains check)
  if (addr) {
    filtered = filtered.filter((r) => r.address.toLowerCase().includes(addr.toLowerCase()))
  }

  // Filter by cuisine
  if (cuisine) {
    const cuisines = cuisine.split(",")
    filtered = filtered.filter((r) =>
      cuisines.some((c) => r.cuisines.some((rc) => rc.toLowerCase() === c.toLowerCase())),
    )
  }

  // Filter by open status
  if (open === "true") {
    filtered = filtered.filter((r) => r.isOpen)
  }

  // Filter by rating
  if (rating) {
    const minRating = Number.parseFloat(rating)
    filtered = filtered.filter((r) => r.rating >= minRating)
  }

  // Filter by delivery time
  if (deliveryTime) {
    const maxTime = Number.parseInt(deliveryTime)
    filtered = filtered.filter((r) => r.deliveryEtaMins <= maxTime)
  }

  return NextResponse.json({
    success: true,
    data: filtered,
    count: filtered.length,
  })
}
