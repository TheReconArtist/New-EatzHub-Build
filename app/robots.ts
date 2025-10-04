import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/dashboard/", "/admin/", "/api/", "/auth/", "/profile/", "/orders/", "/_next/", "/private/"],
      },
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/dashboard/", "/admin/", "/api/", "/auth/", "/profile/", "/orders/"],
      },
    ],
    sitemap: "https://eatzhub.com/sitemap.xml",
    host: "https://eatzhub.com",
  }
}
