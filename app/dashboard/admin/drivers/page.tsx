import type { Metadata } from "next"
import { AdminDriversClient } from "@/components/admin/admin-drivers-client"

export const metadata: Metadata = {
  title: "Drivers | EatzHub Admin",
  description: "Manage delivery drivers",
}

export default function DriversPage() {
  return <AdminDriversClient />
}
