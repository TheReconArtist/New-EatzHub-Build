import { type NextRequest, NextResponse } from "next/server"
import { readFile } from "fs/promises"
import { join } from "path"

// Simulate network delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export async function GET(request: NextRequest, { params }: { params: { restaurantId: string } }) {
  await delay(300)

  try {
    const filePath = join(process.cwd(), "data", "menus", `${params.restaurantId}.json`)
    const fileContent = await readFile(filePath, "utf-8")
    const menuData = JSON.parse(fileContent)

    return NextResponse.json({
      success: true,
      data: menuData,
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Menu not found",
      },
      { status: 404 },
    )
  }
}
