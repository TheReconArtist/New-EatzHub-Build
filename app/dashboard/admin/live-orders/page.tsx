import type { Metadata } from "next"
import { AdminLiveOrdersClient } from "@/components/admin/admin-live-orders-client"

export const metadata: Metadata = {
  title: "Live Orders - Admin Dashboard | EatzHub",
  description: "Monitor live orders in real-time",
}

export default function AdminLiveOrdersPage() {
  return <AdminLiveOrdersClient />
}
