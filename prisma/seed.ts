import { PrismaClient } from "@prisma/client"
import { generateSlug } from "../lib/utils"

const prisma = new PrismaClient()

async function main() {
  console.log("🌱 Seeding database...")

  // Create cities
  const cities = [
    { name: "San Francisco", slug: "san-francisco", region: "California" },
    { name: "New York", slug: "new-york", region: "New York" },
    { name: "Los Angeles", slug: "los-angeles", region: "California" },
    { name: "Chicago", slug: "chicago", region: "Illinois" },
    { name: "Seattle", slug: "seattle", region: "Washington" },
    { name: "Austin", slug: "austin", region: "Texas" },
    { name: "Boston", slug: "boston", region: "Massachusetts" },
    { name: "Miami", slug: "miami", region: "Florida" },
    { name: "Denver", slug: "denver", region: "Colorado" },
    { name: "Portland", slug: "portland", region: "Oregon" },
  ]

  for (const city of cities) {
    await prisma.city.upsert({
      where: { slug: city.slug },
      update: {},
      create: city,
    })
  }

  // Create cuisines
  const cuisines = [
    { name: "Italian", slug: "italian" },
    { name: "Chinese", slug: "chinese" },
    { name: "Mexican", slug: "mexican" },
    { name: "Japanese", slug: "japanese" },
    { name: "Indian", slug: "indian" },
    { name: "Thai", slug: "thai" },
    { name: "American", slug: "american" },
    { name: "Mediterranean", slug: "mediterranean" },
    { name: "Korean", slug: "korean" },
    { name: "Vietnamese", slug: "vietnamese" },
    { name: "French", slug: "french" },
    { name: "Greek", slug: "greek" },
    { name: "Turkish", slug: "turkish" },
    { name: "Lebanese", slug: "lebanese" },
    { name: "Ethiopian", slug: "ethiopian" },
    { name: "Peruvian", slug: "peruvian" },
    { name: "Brazilian", slug: "brazilian" },
    { name: "Moroccan", slug: "moroccan" },
    { name: "Spanish", slug: "spanish" },
    { name: "German", slug: "german" },
  ]

  for (const cuisine of cuisines) {
    await prisma.cuisine.upsert({
      where: { slug: cuisine.slug },
      update: {},
      create: cuisine,
    })
  }

  // Get created cities and cuisines
  const createdCities = await prisma.city.findMany()
  const createdCuisines = await prisma.cuisine.findMany()

  // Create restaurants
  const restaurants = [
    {
      name: "Mario's Authentic Italian",
      cityName: "San Francisco",
      cuisines: ["Italian"],
      rating: 4.8,
      priceTier: 3,
      etaMin: 25,
      etaMax: 35,
      deliveryFeeCents: 299,
      address: "123 Columbus Ave, San Francisco, CA 94133",
      phone: "(415) 555-0123",
      coverImage: "/italian-restaurant-interior.png",
    },
    {
      name: "Golden Dragon",
      cityName: "San Francisco",
      cuisines: ["Chinese"],
      rating: 4.6,
      priceTier: 2,
      etaMin: 20,
      etaMax: 30,
      deliveryFeeCents: 199,
      address: "456 Grant Ave, San Francisco, CA 94108",
      phone: "(415) 555-0456",
      coverImage: "/chinese-dim-sum.png",
    },
    {
      name: "Taco Libre",
      cityName: "San Francisco",
      cuisines: ["Mexican"],
      rating: 4.7,
      priceTier: 1,
      etaMin: 15,
      etaMax: 25,
      deliveryFeeCents: 149,
      address: "789 Mission St, San Francisco, CA 94103",
      phone: "(415) 555-0789",
      coverImage: "/mexican-taco-restaurant-colorful.jpg",
    },
    {
      name: "Sakura Sushi",
      cityName: "San Francisco",
      cuisines: ["Japanese"],
      rating: 4.9,
      priceTier: 4,
      etaMin: 30,
      etaMax: 45,
      deliveryFeeCents: 399,
      address: "321 Fillmore St, San Francisco, CA 94117",
      phone: "(415) 555-0321",
      coverImage: "/japanese-sushi-restaurant-elegant.jpg",
    },
    {
      name: "Spice Palace",
      cityName: "San Francisco",
      cuisines: ["Indian"],
      rating: 4.5,
      priceTier: 2,
      etaMin: 25,
      etaMax: 40,
      deliveryFeeCents: 249,
      address: "654 Geary Blvd, San Francisco, CA 94102",
      phone: "(415) 555-0654",
      coverImage: "/indian-restaurant-curry-spices.jpg",
    },
    {
      name: "Thai Garden",
      cityName: "San Francisco",
      cuisines: ["Thai"],
      rating: 4.4,
      priceTier: 2,
      etaMin: 20,
      etaMax: 35,
      deliveryFeeCents: 199,
      address: "987 Irving St, San Francisco, CA 94122",
      phone: "(415) 555-0987",
      coverImage: "/thai-restaurant-pad-thai-green-curry.jpg",
    },
    {
      name: "Brooklyn Burger Co",
      cityName: "New York",
      cuisines: ["American"],
      rating: 4.3,
      priceTier: 2,
      etaMin: 15,
      etaMax: 25,
      deliveryFeeCents: 199,
      address: "123 Brooklyn Ave, Brooklyn, NY 11201",
      phone: "(718) 555-0123",
      coverImage: "/american-burger-restaurant-grill.jpg",
    },
    {
      name: "Mediterranean Breeze",
      cityName: "Los Angeles",
      cuisines: ["Mediterranean", "Greek"],
      rating: 4.6,
      priceTier: 3,
      etaMin: 25,
      etaMax: 35,
      deliveryFeeCents: 299,
      address: "456 Sunset Blvd, Los Angeles, CA 90028",
      phone: "(323) 555-0456",
      coverImage: "/mediterranean-restaurant-hummus-olives.jpg",
    },
    {
      name: "Seoul Kitchen",
      cityName: "Los Angeles",
      cuisines: ["Korean"],
      rating: 4.7,
      priceTier: 2,
      etaMin: 20,
      etaMax: 30,
      deliveryFeeCents: 249,
      address: "789 Koreatown Blvd, Los Angeles, CA 90005",
      phone: "(213) 555-0789",
      coverImage: "/korean-restaurant-bbq-kimchi.jpg",
    },
    {
      name: "Pho Saigon",
      cityName: "Seattle",
      cuisines: ["Vietnamese"],
      rating: 4.5,
      priceTier: 1,
      etaMin: 15,
      etaMax: 25,
      deliveryFeeCents: 149,
      address: "321 International District, Seattle, WA 98104",
      phone: "(206) 555-0321",
      coverImage: "/vietnamese-pho-restaurant-noodles.jpg",
    },
  ]

  for (const restaurant of restaurants) {
    const city = createdCities.find((c) => c.name === restaurant.cityName)
    if (!city) continue

    const restaurantCuisines = createdCuisines.filter((c) => restaurant.cuisines.includes(c.name))

    const createdRestaurant = await prisma.restaurant.upsert({
      where: { slug: generateSlug(restaurant.name) },
      update: {},
      create: {
        name: restaurant.name,
        slug: generateSlug(restaurant.name),
        cityId: city.id,
        rating: restaurant.rating,
        priceTier: restaurant.priceTier,
        etaMin: restaurant.etaMin,
        etaMax: restaurant.etaMax,
        deliveryFeeCents: restaurant.deliveryFeeCents,
        address: restaurant.address,
        phone: restaurant.phone,
        coverImage: restaurant.coverImage,
        hoursJson: {
          monday: { open: "11:00", close: "22:00" },
          tuesday: { open: "11:00", close: "22:00" },
          wednesday: { open: "11:00", close: "22:00" },
          thursday: { open: "11:00", close: "22:00" },
          friday: { open: "11:00", close: "23:00" },
          saturday: { open: "10:00", close: "23:00" },
          sunday: { open: "10:00", close: "21:00" },
        },
      },
    })

    // Connect cuisines
    for (const cuisine of restaurantCuisines) {
      await prisma.restaurantCuisine.upsert({
        where: {
          restaurantId_cuisineId: {
            restaurantId: createdRestaurant.id,
            cuisineId: cuisine.id,
          },
        },
        update: {},
        create: {
          restaurantId: createdRestaurant.id,
          cuisineId: cuisine.id,
        },
      })
    }
  }

  // Create sample menu items for each restaurant
  const allRestaurants = await prisma.restaurant.findMany()

  for (const restaurant of allRestaurants) {
    // Create menu categories
    const categories = [
      { name: "Appetizers", sortOrder: 1 },
      { name: "Main Courses", sortOrder: 2 },
      { name: "Desserts", sortOrder: 3 },
      { name: "Beverages", sortOrder: 4 },
    ]

    for (const category of categories) {
      const createdCategory = await prisma.menuCategory.upsert({
        where: {
          restaurantId_name: {
            restaurantId: restaurant.id,
            name: category.name,
          },
        },
        update: {},
        create: {
          restaurantId: restaurant.id,
          name: category.name,
          sortOrder: category.sortOrder,
        },
      })

      // Create sample menu items for each category
      const sampleItems = getSampleMenuItems(restaurant.name, category.name)

      for (const item of sampleItems) {
        await prisma.menuItem.upsert({
          where: {
            restaurantId_categoryId_name: {
              restaurantId: restaurant.id,
              categoryId: createdCategory.id,
              name: item.name,
            },
          },
          update: {},
          create: {
            restaurantId: restaurant.id,
            categoryId: createdCategory.id,
            name: item.name,
            description: item.description,
            priceCents: item.priceCents,
            photoUrl: item.photoUrl,
            calories: item.calories,
            tagsJson: item.tags,
            allergensJson: item.allergens,
          },
        })
      }
    }
  }

  // Create sample promos
  const promos = [
    {
      code: "WELCOME20",
      description: "20% off your first order",
      discountType: "PERCENT" as const,
      value: 20,
      startsAt: new Date(),
      endsAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
      maxRedemptions: 1000,
    },
    {
      code: "FREEDELIV",
      description: "Free delivery on orders over $25",
      discountType: "AMOUNT" as const,
      value: 299, // $2.99 in cents
      startsAt: new Date(),
      endsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      maxRedemptions: 500,
    },
  ]

  for (const promo of promos) {
    await prisma.promo.upsert({
      where: { code: promo.code },
      update: {},
      create: promo,
    })
  }

  console.log("✅ Database seeded successfully!")
}

function getSampleMenuItems(restaurantName: string, categoryName: string) {
  const baseItems = {
    Appetizers: [
      {
        name: "Garlic Bread",
        description: "Freshly baked bread with garlic butter and herbs",
        priceCents: 699,
        calories: 280,
        photoUrl: "/garlic-bread-appetizer.jpg",
        tags: ["vegetarian"],
        allergens: ["gluten", "dairy"],
      },
      {
        name: "Caesar Salad",
        description: "Crisp romaine lettuce with parmesan and croutons",
        priceCents: 899,
        calories: 320,
        photoUrl: "/caesar-salad-fresh.jpg",
        tags: ["vegetarian"],
        allergens: ["dairy", "eggs"],
      },
    ],
    "Main Courses": [
      {
        name: "Signature Pasta",
        description: "House special pasta with seasonal ingredients",
        priceCents: 1599,
        calories: 650,
        photoUrl: "/pasta-main-course.jpg",
        tags: ["popular"],
        allergens: ["gluten", "dairy"],
      },
      {
        name: "Grilled Chicken",
        description: "Tender grilled chicken breast with vegetables",
        priceCents: 1899,
        calories: 480,
        photoUrl: "/grilled-chicken-vegetables.png",
        tags: ["healthy", "protein"],
        allergens: [],
      },
    ],
    Desserts: [
      {
        name: "Chocolate Cake",
        description: "Rich chocolate cake with vanilla ice cream",
        priceCents: 799,
        calories: 420,
        photoUrl: "/chocolate-cake-dessert.jpg",
        tags: ["sweet"],
        allergens: ["gluten", "dairy", "eggs"],
      },
    ],
    Beverages: [
      {
        name: "Fresh Lemonade",
        description: "Freshly squeezed lemon juice with mint",
        priceCents: 399,
        calories: 120,
        photoUrl: "/fresh-lemonade-drink.jpg",
        tags: ["refreshing"],
        allergens: [],
      },
      {
        name: "Coffee",
        description: "Freshly brewed coffee",
        priceCents: 299,
        calories: 5,
        photoUrl: "/coffee-cup-hot.jpg",
        tags: ["caffeine"],
        allergens: [],
      },
    ],
  }

  return baseItems[categoryName as keyof typeof baseItems] || []
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
