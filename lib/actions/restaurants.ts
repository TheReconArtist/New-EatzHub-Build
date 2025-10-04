"use server"

import { createClient } from "@/lib/supabase/server"

export interface RestaurantFilters {
  query?: string
  cuisine?: string
  priceMin?: number
  priceMax?: number
  rating?: number
  sortBy?: "rating" | "eta" | "price" | "distance"
  page?: number
  limit?: number
}

export interface Restaurant {
  id: string
  name: string
  description: string | null
  image_url: string | null
  cuisine_type: string
  rating: number
  delivery_time_min: number
  delivery_time_max: number
  delivery_fee: number
  minimum_order: number
  is_featured: boolean
  is_active: boolean
  address: string
  phone: string | null
  created_at: string
  updated_at: string
}

export interface Cuisine {
  name: string
  slug: string
}

const SAMPLE_RESTAURANTS = [
  {
    id: "1",
    name: "Bella Vista Italian",
    description: "Authentic Italian cuisine with fresh pasta and wood-fired pizzas",
    image_url: "/italian-restaurant-exterior.png",
    cuisine_type: "Italian",
    rating: 4.8,
    delivery_time_min: 25,
    delivery_time_max: 35,
    delivery_fee: 2.99,
    minimum_order: 15.0,
    is_featured: true,
    is_active: true,
    address: "123 Columbus Ave, San Francisco, CA 94133",
    phone: "(415) 555-0123",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Dragon Palace",
    description: "Traditional Chinese dishes with modern presentation",
    image_url: "/bustling-chinese-restaurant.png",
    cuisine_type: "Chinese",
    rating: 4.6,
    delivery_time_min: 30,
    delivery_time_max: 40,
    delivery_fee: 1.99,
    minimum_order: 20.0,
    is_featured: true,
    is_active: true,
    address: "456 Grant Ave, San Francisco, CA 94108",
    phone: "(415) 555-0456",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "3",
    name: "Taco Libre",
    description: "Fresh Mexican street food and authentic tacos",
    image_url: "/mexican-restaurant-tacos.jpg",
    cuisine_type: "Mexican",
    rating: 4.7,
    delivery_time_min: 20,
    delivery_time_max: 30,
    delivery_fee: 1.49,
    minimum_order: 12.0,
    is_featured: true,
    is_active: true,
    address: "789 Mission St, San Francisco, CA 94103",
    phone: "(415) 555-0789",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "4",
    name: "Sakura Sushi",
    description: "Premium sushi and Japanese cuisine",
    image_url: "/japanese-sushi-restaurant.png",
    cuisine_type: "Japanese",
    rating: 4.9,
    delivery_time_min: 35,
    delivery_time_max: 45,
    delivery_fee: 3.99,
    minimum_order: 25.0,
    is_featured: true,
    is_active: true,
    address: "321 Fillmore St, San Francisco, CA 94117",
    phone: "(415) 555-0321",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "5",
    name: "The Burger Joint",
    description: "Gourmet burgers made with locally sourced ingredients",
    image_url: "/burger-restaurant-american.jpg",
    cuisine_type: "American",
    rating: 4.5,
    delivery_time_min: 15,
    delivery_time_max: 25,
    delivery_fee: 2.49,
    minimum_order: 10.0,
    is_featured: true,
    is_active: true,
    address: "654 Valencia St, San Francisco, CA 94110",
    phone: "(415) 555-0654",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "6",
    name: "Seoul Kitchen",
    description: "Authentic Korean BBQ and traditional dishes",
    image_url: "/korean-bbq-restaurant.jpg",
    cuisine_type: "Korean",
    rating: 4.7,
    delivery_time_min: 30,
    delivery_time_max: 40,
    delivery_fee: 2.99,
    minimum_order: 22.0,
    is_featured: true,
    is_active: true,
    address: "369 Irving St, San Francisco, CA 94122",
    phone: "(415) 555-0369",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]

const SAMPLE_MENU_ITEMS = [
  // Taco Libre Menu Items
  {
    id: "1",
    restaurant_id: "3",
    name: "Carnitas Tacos",
    description: "Slow-cooked pork shoulder with onions, cilantro, and salsa verde",
    price: 12.99,
    image_url: "/carnitas-tacos.jpg",
    is_popular: true,
    category: { id: "1", name: "Tacos", description: "Authentic Mexican tacos" },
  },
  {
    id: "2",
    restaurant_id: "3",
    name: "Carne Asada Burrito",
    description: "Grilled steak with rice, beans, cheese, and pico de gallo",
    price: 14.99,
    image_url: "/carne-asada-burrito.jpg",
    is_popular: true,
    category: { id: "2", name: "Burritos", description: "Large flour tortilla wraps" },
  },
  {
    id: "3",
    restaurant_id: "3",
    name: "Chicken Quesadilla",
    description: "Grilled chicken with melted cheese in a crispy tortilla",
    price: 10.99,
    image_url: "/chicken-quesadilla.jpg",
    is_popular: false,
    category: { id: "3", name: "Quesadillas", description: "Grilled tortillas with cheese" },
  },
  {
    id: "4",
    restaurant_id: "3",
    name: "Guacamole & Chips",
    description: "Fresh avocado dip with crispy tortilla chips",
    price: 8.99,
    image_url: "/guacamole-chips.jpg",
    is_popular: false,
    category: { id: "4", name: "Appetizers", description: "Start your meal right" },
  },
  // Bella Vista Italian Menu Items
  {
    id: "5",
    restaurant_id: "1",
    name: "Margherita Pizza",
    description: "Fresh mozzarella, basil, and tomato sauce on wood-fired crust",
    price: 16.99,
    image_url: "/margherita-pizza.jpg",
    is_popular: true,
    category: { id: "5", name: "Pizza", description: "Wood-fired artisan pizzas" },
  },
  {
    id: "6",
    restaurant_id: "1",
    name: "Spaghetti Carbonara",
    description: "Fresh pasta with pancetta, eggs, and parmesan cheese",
    price: 18.99,
    image_url: "/spaghetti-carbonara.jpg",
    is_popular: true,
    category: { id: "6", name: "Pasta", description: "Fresh handmade pasta dishes" },
  },
]

const USE_SAMPLE_DATA = true // Set to false once database tables are created

async function checkTablesExist(): Promise<boolean> {
  // If we're using sample data, don't even try to check the database
  if (USE_SAMPLE_DATA) {
    return false
  }

  try {
    const supabase = await createClient()
    // Try a simple query to check if tables exist
    const { error } = await supabase.from("restaurants").select("count", { count: "exact", head: true })
    return !error
  } catch (error) {
    // If any error occurs (including schema cache errors), assume tables don't exist
    return false
  }
}

export async function getRestaurants(citySlug: string, filters: RestaurantFilters = {}) {
  const { query, cuisine, priceMin, priceMax, rating, sortBy = "rating", page = 1, limit = 12 } = filters
  const offset = (page - 1) * limit

  if (USE_SAMPLE_DATA) {
    console.log("[v0] Using sample data for restaurant search")
    let filteredRestaurants = [...SAMPLE_RESTAURANTS]

    // Apply filters to sample data
    if (query) {
      filteredRestaurants = filteredRestaurants.filter(
        (r) =>
          r.name.toLowerCase().includes(query.toLowerCase()) ||
          r.description?.toLowerCase().includes(query.toLowerCase()),
      )
    }

    if (cuisine) {
      filteredRestaurants = filteredRestaurants.filter((r) => r.cuisine_type === cuisine)
    }

    if (rating !== undefined) {
      filteredRestaurants = filteredRestaurants.filter((r) => r.rating >= rating)
    }

    // Apply sorting
    switch (sortBy) {
      case "rating":
        filteredRestaurants.sort((a, b) => b.rating - a.rating)
        break
      case "eta":
        filteredRestaurants.sort((a, b) => a.delivery_time_min - b.delivery_time_min)
        break
      case "price":
        filteredRestaurants.sort((a, b) => a.minimum_order - b.minimum_order)
        break
      case "distance":
        // Keep original order for distance (sample data)
        break
    }

    const paginatedRestaurants = filteredRestaurants.slice(offset, offset + limit)

    return {
      restaurants: paginatedRestaurants.map(transformRestaurant),
      pagination: {
        page,
        limit,
        total: filteredRestaurants.length,
        pages: Math.ceil(filteredRestaurants.length / limit),
      },
    }
  }

  const tablesExist = await checkTablesExist()
  if (!tablesExist) {
    console.log("[v0] Database tables don't exist, using sample data")
    return {
      restaurants: SAMPLE_RESTAURANTS.slice(offset, offset + limit).map(transformRestaurant),
      pagination: {
        page,
        limit,
        total: SAMPLE_RESTAURANTS.length,
        pages: Math.ceil(SAMPLE_RESTAURANTS.length / limit),
      },
    }
  }

  const supabase = await createClient()

  try {
    // Build the query
    let supabaseQuery = supabase.from("restaurants").select("*").eq("is_active", true)

    // Apply filters
    if (query) {
      supabaseQuery = supabaseQuery.ilike("name", `%${query}%`)
    }

    if (cuisine) {
      supabaseQuery = supabaseQuery.eq("cuisine_type", cuisine)
    }

    if (rating !== undefined) {
      supabaseQuery = supabaseQuery.gte("rating", rating)
    }

    // Apply sorting
    switch (sortBy) {
      case "rating":
        supabaseQuery = supabaseQuery.order("rating", { ascending: false })
        break
      case "eta":
        supabaseQuery = supabaseQuery.order("delivery_time_min", { ascending: true })
        break
      case "price":
        supabaseQuery = supabaseQuery.order("minimum_order", { ascending: true })
        break
      case "distance":
        supabaseQuery = supabaseQuery.order("created_at", { ascending: false })
        break
    }

    // Add secondary sort for consistency
    supabaseQuery = supabaseQuery.order("name", { ascending: true })

    // Apply pagination
    supabaseQuery = supabaseQuery.range(offset, offset + limit - 1)

    const { data: restaurants, error, count } = await supabaseQuery

    if (error) {
      console.error("Error fetching restaurants:", error)
      return {
        restaurants: SAMPLE_RESTAURANTS.slice(offset, offset + limit).map(transformRestaurant),
        pagination: {
          page,
          limit,
          total: SAMPLE_RESTAURANTS.length,
          pages: Math.ceil(SAMPLE_RESTAURANTS.length / limit),
        },
      }
    }

    // Transform data to match expected format
    const transformedRestaurants = restaurants?.map(transformRestaurant) || []

    return {
      restaurants: transformedRestaurants,
      pagination: {
        page,
        limit,
        total: count || 0,
        pages: Math.ceil((count || 0) / limit),
      },
    }
  } catch (error) {
    console.error("Database connection error:", error)
    return {
      restaurants: SAMPLE_RESTAURANTS.slice(offset, offset + limit).map(transformRestaurant),
      pagination: {
        page,
        limit,
        total: SAMPLE_RESTAURANTS.length,
        pages: Math.ceil(SAMPLE_RESTAURANTS.length / limit),
      },
    }
  }
}

export async function getFeaturedRestaurants(citySlug: string, limit = 8) {
  console.log("[v0] Using sample featured restaurants")
  return SAMPLE_RESTAURANTS.filter((r) => r.is_featured && r.rating >= 4.0)
    .slice(0, limit)
    .map(transformRestaurant)
}

export async function getPopularCuisines(citySlug: string, limit = 10) {
  console.log("[v0] Using sample cuisines")
  const sampleCuisines = Array.from(new Set(SAMPLE_RESTAURANTS.map((r) => r.cuisine_type)))
  return sampleCuisines.slice(0, limit).map((name) => ({
    name,
    slug: name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, ""),
  }))
}

export async function getRestaurantBySlug(slug: string) {
  if (USE_SAMPLE_DATA) {
    console.log("[v0] Using sample data for restaurant by slug:", slug)
    const sampleRestaurant = SAMPLE_RESTAURANTS.find(
      (r) =>
        r.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "") === slug,
    )
    if (sampleRestaurant) {
      return {
        id: sampleRestaurant.id,
        name: sampleRestaurant.name,
        description: sampleRestaurant.description,
        slug: sampleRestaurant.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, ""),
        rating: sampleRestaurant.rating,
        priceTier: Math.ceil(sampleRestaurant.minimum_order / 10),
        coverImage: sampleRestaurant.image_url,
        etaMin: sampleRestaurant.delivery_time_min,
        etaMax: sampleRestaurant.delivery_time_max,
        deliveryFeeCents: Math.round(sampleRestaurant.delivery_fee * 100),
        minimumOrderCents: Math.round(sampleRestaurant.minimum_order * 100),
        address: sampleRestaurant.address,
        phone: sampleRestaurant.phone,
        cuisines: [{ name: sampleRestaurant.cuisine_type, slug: sampleRestaurant.cuisine_type.toLowerCase() }],
      }
    }
    return null
  }

  const tablesExist = await checkTablesExist()
  if (!tablesExist) {
    console.log("[v0] Database tables don't exist, using sample data for slug:", slug)
    const sampleRestaurant = SAMPLE_RESTAURANTS.find(
      (r) =>
        r.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "") === slug,
    )
    if (sampleRestaurant) {
      return {
        id: sampleRestaurant.id,
        name: sampleRestaurant.name,
        description: sampleRestaurant.description,
        slug: sampleRestaurant.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, ""),
        rating: sampleRestaurant.rating,
        priceTier: Math.ceil(sampleRestaurant.minimum_order / 10),
        coverImage: sampleRestaurant.image_url,
        etaMin: sampleRestaurant.delivery_time_min,
        etaMax: sampleRestaurant.delivery_time_max,
        deliveryFeeCents: Math.round(sampleRestaurant.delivery_fee * 100),
        minimumOrderCents: Math.round(sampleRestaurant.minimum_order * 100),
        address: sampleRestaurant.address,
        phone: sampleRestaurant.phone,
        cuisines: [{ name: sampleRestaurant.cuisine_type, slug: sampleRestaurant.cuisine_type.toLowerCase() }],
      }
    }
    return null
  }

  const supabase = await createClient()

  try {
    // Convert slug back to name for search (simple approach)
    const searchName = slug.replace(/-/g, " ")

    const { data: restaurants, error } = await supabase
      .from("restaurants")
      .select("*")
      .eq("is_active", true)
      .ilike("name", `%${searchName}%`)
      .limit(1)

    if (error) {
      console.error("Error fetching restaurant by slug:", error)
      const sampleRestaurant = SAMPLE_RESTAURANTS.find(
        (r) =>
          r.name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "") === slug,
      )
      if (sampleRestaurant) {
        return {
          id: sampleRestaurant.id,
          name: sampleRestaurant.name,
          description: sampleRestaurant.description,
          slug: sampleRestaurant.name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, ""),
          rating: sampleRestaurant.rating,
          priceTier: Math.ceil(sampleRestaurant.minimum_order / 10),
          coverImage: sampleRestaurant.image_url,
          etaMin: sampleRestaurant.delivery_time_min,
          etaMax: sampleRestaurant.delivery_time_max,
          deliveryFeeCents: Math.round(sampleRestaurant.delivery_fee * 100),
          minimumOrderCents: Math.round(sampleRestaurant.minimum_order * 100),
          address: sampleRestaurant.address,
          phone: sampleRestaurant.phone,
          cuisines: [{ name: sampleRestaurant.cuisine_type, slug: sampleRestaurant.cuisine_type.toLowerCase() }],
        }
      }
      return null
    }

    const restaurant = restaurants?.[0]
    if (!restaurant) return null

    return {
      id: restaurant.id,
      name: restaurant.name,
      description: restaurant.description,
      slug: restaurant.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, ""),
      rating: restaurant.rating,
      priceTier: Math.ceil(restaurant.minimum_order / 10), // Simple price tier calculation
      coverImage: restaurant.image_url,
      etaMin: restaurant.delivery_time_min,
      etaMax: restaurant.delivery_time_max,
      deliveryFeeCents: Math.round(restaurant.delivery_fee * 100),
      minimumOrderCents: Math.round(restaurant.minimum_order * 100),
      address: restaurant.address,
      phone: restaurant.phone,
      cuisines: [{ name: restaurant.cuisine_type, slug: restaurant.cuisine_type.toLowerCase() }],
    }
  } catch (error) {
    console.error("Database connection error:", error)
    return null
  }
}

export async function getRestaurantById(restaurantId: string) {
  if (USE_SAMPLE_DATA) {
    console.log("[v0] Using sample data for restaurant by ID:", restaurantId)
    const sampleRestaurant = SAMPLE_RESTAURANTS.find((r) => r.id === restaurantId)
    if (sampleRestaurant) {
      return {
        id: sampleRestaurant.id,
        name: sampleRestaurant.name,
        description: sampleRestaurant.description,
        slug: sampleRestaurant.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, ""),
        rating: sampleRestaurant.rating,
        priceTier: Math.ceil(sampleRestaurant.minimum_order / 10),
        coverImage: sampleRestaurant.image_url,
        etaMin: sampleRestaurant.delivery_time_min,
        etaMax: sampleRestaurant.delivery_time_max,
        deliveryFeeCents: Math.round(sampleRestaurant.delivery_fee * 100),
        minimumOrderCents: Math.round(sampleRestaurant.minimum_order * 100),
        address: sampleRestaurant.address,
        phone: sampleRestaurant.phone,
        cuisines: [{ name: sampleRestaurant.cuisine_type, slug: sampleRestaurant.cuisine_type.toLowerCase() }],
      }
    }
    return null
  }

  const tablesExist = await checkTablesExist()
  if (!tablesExist) {
    console.log("[v0] Database tables don't exist, using sample data for ID:", restaurantId)
    const sampleRestaurant = SAMPLE_RESTAURANTS.find((r) => r.id === restaurantId)
    if (sampleRestaurant) {
      return {
        id: sampleRestaurant.id,
        name: sampleRestaurant.name,
        description: sampleRestaurant.description,
        slug: sampleRestaurant.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, ""),
        rating: sampleRestaurant.rating,
        priceTier: Math.ceil(sampleRestaurant.minimum_order / 10),
        coverImage: sampleRestaurant.image_url,
        etaMin: sampleRestaurant.delivery_time_min,
        etaMax: sampleRestaurant.delivery_time_max,
        deliveryFeeCents: Math.round(sampleRestaurant.delivery_fee * 100),
        minimumOrderCents: Math.round(sampleRestaurant.minimum_order * 100),
        address: sampleRestaurant.address,
        phone: sampleRestaurant.phone,
        cuisines: [{ name: sampleRestaurant.cuisine_type, slug: sampleRestaurant.cuisine_type.toLowerCase() }],
      }
    }
    return null
  }

  const supabase = await createClient()

  try {
    const { data: restaurant, error } = await supabase
      .from("restaurants")
      .select("*")
      .eq("id", restaurantId)
      .eq("is_active", true)
      .single()

    if (error) {
      console.error("Error fetching restaurant by ID:", error)
      const sampleRestaurant = SAMPLE_RESTAURANTS.find((r) => r.id === restaurantId)
      if (sampleRestaurant) {
        return {
          id: sampleRestaurant.id,
          name: sampleRestaurant.name,
          description: sampleRestaurant.description,
          slug: sampleRestaurant.name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, ""),
          rating: sampleRestaurant.rating,
          priceTier: Math.ceil(sampleRestaurant.minimum_order / 10),
          coverImage: sampleRestaurant.image_url,
          etaMin: sampleRestaurant.delivery_time_min,
          etaMax: sampleRestaurant.delivery_time_max,
          deliveryFeeCents: Math.round(sampleRestaurant.delivery_fee * 100),
          minimumOrderCents: Math.round(sampleRestaurant.minimum_order * 100),
          address: sampleRestaurant.address,
          phone: sampleRestaurant.phone,
          cuisines: [{ name: sampleRestaurant.cuisine_type, slug: sampleRestaurant.cuisine_type.toLowerCase() }],
        }
      }
      return null
    }

    if (!restaurant) return null

    return {
      id: restaurant.id,
      name: restaurant.name,
      description: restaurant.description,
      slug: restaurant.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, ""),
      rating: restaurant.rating,
      priceTier: Math.ceil(restaurant.minimum_order / 10),
      coverImage: restaurant.image_url,
      etaMin: restaurant.delivery_time_min,
      etaMax: restaurant.delivery_time_max,
      deliveryFeeCents: Math.round(restaurant.delivery_fee * 100),
      minimumOrderCents: Math.round(restaurant.minimum_order * 100),
      address: restaurant.address,
      phone: restaurant.phone,
      cuisines: [{ name: restaurant.cuisine_type, slug: restaurant.cuisine_type.toLowerCase() }],
    }
  } catch (error) {
    console.error("Database connection error:", error)
    return null
  }
}

export async function getMenuItems(restaurantId: string) {
  if (USE_SAMPLE_DATA) {
    console.log("[v0] Using sample data for menu items, restaurant ID:", restaurantId)
    const sampleMenuItems = SAMPLE_MENU_ITEMS.filter((item) => item.restaurant_id === restaurantId)

    return sampleMenuItems.map((item) => ({
      id: item.id,
      name: item.name,
      description: item.description,
      price: item.price,
      priceCents: Math.round(item.price * 100),
      imageUrl: item.image_url,
      isPopular: item.is_popular,
      category: item.category,
    }))
  }

  const tablesExist = await checkTablesExist()
  if (!tablesExist) {
    console.log("[v0] Database tables don't exist, using sample menu data for restaurant:", restaurantId)
    const sampleMenuItems = SAMPLE_MENU_ITEMS.filter((item) => item.restaurant_id === restaurantId)

    return sampleMenuItems.map((item) => ({
      id: item.id,
      name: item.name,
      description: item.description,
      price: item.price,
      priceCents: Math.round(item.price * 100),
      imageUrl: item.image_url,
      isPopular: item.is_popular,
      category: item.category,
    }))
  }

  const supabase = await createClient()

  try {
    const { data: menuItems, error } = await supabase
      .from("menu_items")
      .select(`
        *,
        menu_categories (
          id,
          name,
          description
        )
      `)
      .eq("restaurant_id", restaurantId)
      .eq("is_available", true)
      .order("sort_order", { ascending: true })

    if (error) {
      console.error("Error fetching menu items:", error)
      const sampleMenuItems = SAMPLE_MENU_ITEMS.filter((item) => item.restaurant_id === restaurantId)

      return sampleMenuItems.map((item) => ({
        id: item.id,
        name: item.name,
        description: item.description,
        price: item.price,
        priceCents: Math.round(item.price * 100),
        imageUrl: item.image_url,
        isPopular: item.is_popular,
        category: item.category,
      }))
    }

    return (
      menuItems?.map((item) => ({
        id: item.id,
        name: item.name,
        description: item.description,
        price: item.price,
        priceCents: Math.round(item.price * 100),
        imageUrl: item.image_url,
        isPopular: item.is_popular,
        category: item.menu_categories
          ? {
              id: item.menu_categories.id,
              name: item.menu_categories.name,
              description: item.menu_categories.description,
            }
          : null,
      })) || []
    )
  } catch (error) {
    console.error("Database connection error:", error)
    const sampleMenuItems = SAMPLE_MENU_ITEMS.filter((item) => item.restaurant_id === restaurantId)

    return sampleMenuItems.map((item) => ({
      id: item.id,
      name: item.name,
      description: item.description,
      price: item.price,
      priceCents: Math.round(item.price * 100),
      imageUrl: item.image_url,
      isPopular: item.is_popular,
      category: item.category,
    }))
  }
}

function transformRestaurant(restaurant: any) {
  return {
    id: restaurant.id,
    name: restaurant.name,
    slug: restaurant.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, ""),
    rating: restaurant.rating,
    priceTier: Math.ceil(restaurant.minimum_order / 10), // Simple price tier calculation
    coverImage: restaurant.image_url,
    etaMin: restaurant.delivery_time_min,
    etaMax: restaurant.delivery_time_max,
    deliveryFeeCents: Math.round(restaurant.delivery_fee * 100),
    cuisines: [{ name: restaurant.cuisine_type, slug: restaurant.cuisine_type.toLowerCase() }],
  }
}
