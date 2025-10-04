import { type NextRequest, NextResponse } from "next/server"

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// Mock coupon database
const MOCK_COUPONS: Record<string, { code: string; discount: number; type: "percentage" | "fixed" }> = {
  SAVE10: { code: "SAVE10", discount: 10, type: "percentage" },
  SAVE20: { code: "SAVE20", discount: 20, type: "percentage" },
  FLAT5: { code: "FLAT5", discount: 500, type: "fixed" }, // $5.00 in cents
  WELCOME: { code: "WELCOME", discount: 15, type: "percentage" },
}

export async function POST(request: NextRequest) {
  await delay(400)

  const body = await request.json()
  const { code, subtotal } = body

  const coupon = MOCK_COUPONS[code.toUpperCase()]

  if (!coupon) {
    return NextResponse.json(
      {
        success: false,
        error: "Invalid coupon code",
      },
      { status: 400 },
    )
  }

  let discountAmount = 0
  if (coupon.type === "percentage") {
    discountAmount = Math.round((subtotal * coupon.discount) / 100)
  } else {
    discountAmount = coupon.discount
  }

  return NextResponse.json({
    success: true,
    data: {
      code: coupon.code,
      discount: coupon.discount,
      type: coupon.type,
      discountAmount,
    },
  })
}
