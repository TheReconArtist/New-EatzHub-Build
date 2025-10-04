import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "EatzHub - Restaurants Keep 100%",
    short_name: "EatzHub",
    description: "The food delivery platform where restaurants keep 100% of order value",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#000000",
    orientation: "portrait",
    categories: ["food", "delivery", "restaurants"],
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
    shortcuts: [
      {
        name: "Search Restaurants",
        short_name: "Search",
        description: "Find restaurants near you",
        url: "/search",
        icons: [{ src: "/icon-192.png", sizes: "192x192" }],
      },
      {
        name: "Merchant Portal",
        short_name: "Merchant",
        description: "Restaurant owner dashboard",
        url: "/merchant",
        icons: [{ src: "/icon-192.png", sizes: "192x192" }],
      },
    ],
  }
}
