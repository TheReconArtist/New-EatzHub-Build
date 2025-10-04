import Script from "next/script"

interface RestaurantStructuredDataProps {
  restaurant: {
    id: string
    name: string
    description?: string
    cuisine_type: string
    street_address: string
    city: string
    state: string
    postal_code: string
    phone?: string
    website_url?: string
    average_rating: number
    total_reviews: number
    price_range: number
  }
}

export function RestaurantStructuredData({ restaurant }: RestaurantStructuredDataProps) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: restaurant.name,
    description: restaurant.description,
    servesCuisine: restaurant.cuisine_type,
    address: {
      "@type": "PostalAddress",
      streetAddress: restaurant.street_address,
      addressLocality: restaurant.city,
      addressRegion: restaurant.state,
      postalCode: restaurant.postal_code,
      addressCountry: "US",
    },
    telephone: restaurant.phone,
    url: restaurant.website_url,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: restaurant.average_rating,
      reviewCount: restaurant.total_reviews,
      bestRating: 5,
      worstRating: 1,
    },
    priceRange: "$".repeat(restaurant.price_range),
    acceptsReservations: false,
    hasDeliveryMethod: {
      "@type": "DeliveryMethod",
      name: "Delivery",
    },
  }

  return (
    <Script
      id="restaurant-structured-data"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}

interface OrganizationStructuredDataProps {
  organization: {
    name: string
    url: string
    logo: string
    description: string
    contactPoint: {
      telephone: string
      contactType: string
    }
  }
}

export function OrganizationStructuredData({ organization }: OrganizationStructuredDataProps) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: organization.name,
    url: organization.url,
    logo: organization.logo,
    description: organization.description,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: organization.contactPoint.telephone,
      contactType: organization.contactPoint.contactType,
    },
    sameAs: ["https://twitter.com/eatzhub", "https://facebook.com/eatzhub", "https://instagram.com/eatzhub"],
  }

  return (
    <Script
      id="organization-structured-data"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}

export function BreadcrumbStructuredData({ items }: { items: Array<{ name: string; url: string }> }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }

  return (
    <Script
      id="breadcrumb-structured-data"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}
