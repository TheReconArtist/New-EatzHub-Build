import type { Metadata } from "next"
import { AdminRestaurantsClient } from "@/components/admin/admin-restaurants-client"

export const metadata: Metadata = {
  title: "Restaurants - Admin Dashboard | EatzHub",
  description: "Manage restaurant partners",
}

export default function AdminRestaurantsPage() {
  return <AdminRestaurantsClient />
}
