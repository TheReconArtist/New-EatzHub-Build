import type { Metadata } from "next"
import { CityPageClient } from "./client"

interface CityPageProps {
  params: {
    slug: string
  }
  searchParams: {
    page?: string
    sort?: string
    cuisine?: string
  }
}

const cityMap: Record<string, { name: string; state: string; description: string }> = {
  "san-francisco": {
    name: "San Francisco",
    state: "CA",
    description: "Diverse culinary scene from food trucks to Michelin stars",
  },
  "new-york": {
    name: "New York",
    state: "NY",
    description: "The city that never sleeps, with food that never disappoints",
  },
  "los-angeles": {
    name: "Los Angeles",
    state: "CA",
    description: "From food trucks to celebrity chef restaurants",
  },
  chicago: {
    name: "Chicago",
    state: "IL",
    description: "Deep dish pizza and so much more",
  },
  seattle: {
    name: "Seattle",
    state: "WA",
    description: "Coffee culture and Pacific Northwest cuisine",
  },
  austin: {
    name: "Austin",
    state: "TX",
    description: "Keep it weird with amazing BBQ and food trucks",
  },
}

export async function generateMetadata({ params }: CityPageProps): Promise<Metadata> {
  const city = cityMap[params.slug]
  if (!city) {
    return {
      title: "City Not Found - EatzHub",
    }
  }

  return {
    title: `Food Delivery in ${city.name}, ${city.state} - EatzHub`,
    description: `Order food delivery from the best restaurants in ${city.name}. ${city.description}`,
  }
}

export default function CityPage({ params, searchParams }: CityPageProps) {
  return <CityPageClient params={params} searchParams={searchParams} />
}
