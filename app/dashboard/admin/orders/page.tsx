import type { Metadata } from "next"
import { AdminOrdersClient } from "@/components/admin/admin-orders-client"

export const metadata: Metadata = {
  title: "Orders - Admin Dashboard | EatzHub",
  description: "Manage all orders",
}

export default function AdminOrdersPage() {
  return <AdminOrdersClient />
}
