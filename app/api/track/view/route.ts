import { type NextRequest, NextResponse } from "next/server"

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export async function POST(request: NextRequest) {
  await delay(200)

  const body = await request.json()
  const { restaurantId, userId } = body

  // Mock tracking - in production this would save to database
  console.log("[v0] Tracked view:", { restaurantId, userId, timestamp: new Date().toISOString() })

  return NextResponse.json({
    success: true,
    message: "View tracked successfully",
  })
}
