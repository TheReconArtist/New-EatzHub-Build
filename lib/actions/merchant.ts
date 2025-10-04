"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export interface RestaurantOnboardingData {
  // Step 1: Basic Info
  name: string
  phone: string
  description: string
  cuisine_type: string
  price_range: number
  address: string
  delivery_time_min: number
  delivery_time_max: number
  delivery_fee: number
  minimum_order: number
  image_url?: string

  // Step 2: Business Details
  operating_hours?: Record<string, { open: boolean; start: string; end: string }>
  delivery_radius?: number
  accepts_cash?: boolean
  accepts_card?: boolean

  // Step 3: Menu Items (handled separately)

  // Step 4: Bank Info
  stripe_account_id?: string
}

export async function createRestaurant(data: RestaurantOnboardingData) {
  const supabase = await createClient()

  try {
    const { data: restaurant, error } = await supabase
      .from("restaurants")
      .insert({
        name: data.name,
        phone: data.phone,
        description: data.description,
        cuisine_type: data.cuisine_type,
        price_range: data.price_range,
        address: data.address,
        delivery_time_min: data.delivery_time_min,
        delivery_time_max: data.delivery_time_max,
        delivery_fee: data.delivery_fee,
        minimum_order: data.minimum_order,
        image_url: data.image_url,
        operating_hours: data.operating_hours,
        delivery_radius: data.delivery_radius,
        accepts_cash: data.accepts_cash ?? true,
        accepts_card: data.accepts_card ?? true,
        is_active: false, // Inactive until fully onboarded
        rating: 0,
      })
      .select()
      .single()

    if (error) {
      console.error("[v0] Error creating restaurant:", error)
      return { success: false, error: error.message }
    }

    revalidatePath("/dashboard/merchant")
    return { success: true, restaurant }
  } catch (error) {
    console.error("[v0] Exception creating restaurant:", error)
    return { success: false, error: "Failed to create restaurant" }
  }
}

export async function updateRestaurant(restaurantId: string, data: Partial<RestaurantOnboardingData>) {
  const supabase = await createClient()

  try {
    const { data: restaurant, error } = await supabase
      .from("restaurants")
      .update(data)
      .eq("id", restaurantId)
      .select()
      .single()

    if (error) {
      console.error("[v0] Error updating restaurant:", error)
      return { success: false, error: error.message }
    }

    revalidatePath("/dashboard/merchant")
    return { success: true, restaurant }
  } catch (error) {
    console.error("[v0] Exception updating restaurant:", error)
    return { success: false, error: "Failed to update restaurant" }
  }
}

export async function addMenuItem(
  restaurantId: string,
  menuItem: {
    name: string
    description: string
    price: number
    category_id: string
    image_url?: string
    is_available?: boolean
  },
) {
  const supabase = await createClient()

  try {
    const { data, error } = await supabase
      .from("menu_items")
      .insert({
        restaurant_id: restaurantId,
        ...menuItem,
        is_available: menuItem.is_available ?? true,
      })
      .select()
      .single()

    if (error) {
      console.error("[v0] Error adding menu item:", error)
      return { success: false, error: error.message }
    }

    revalidatePath(`/restaurant/${restaurantId}`)
    return { success: true, menuItem: data }
  } catch (error) {
    console.error("[v0] Exception adding menu item:", error)
    return { success: false, error: "Failed to add menu item" }
  }
}

export async function createMenuCategory(
  restaurantId: string,
  category: {
    name: string
    description?: string
  },
) {
  const supabase = await createClient()

  try {
    const { data, error } = await supabase
      .from("menu_categories")
      .insert({
        restaurant_id: restaurantId,
        ...category,
      })
      .select()
      .single()

    if (error) {
      console.error("[v0] Error creating menu category:", error)
      return { success: false, error: error.message }
    }

    return { success: true, category: data }
  } catch (error) {
    console.error("[v0] Exception creating menu category:", error)
    return { success: false, error: "Failed to create menu category" }
  }
}

export async function activateRestaurant(restaurantId: string) {
  const supabase = await createClient()

  try {
    const { data, error } = await supabase
      .from("restaurants")
      .update({ is_active: true })
      .eq("id", restaurantId)
      .select()
      .single()

    if (error) {
      console.error("[v0] Error activating restaurant:", error)
      return { success: false, error: error.message }
    }

    revalidatePath("/dashboard/merchant")
    return { success: true, restaurant: data }
  } catch (error) {
    console.error("[v0] Exception activating restaurant:", error)
    return { success: false, error: "Failed to activate restaurant" }
  }
}
