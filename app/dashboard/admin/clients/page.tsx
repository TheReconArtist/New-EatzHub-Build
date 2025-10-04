import type { Metadata } from "next"
import { AdminClientsClient } from "@/components/admin/admin-clients-client"

export const metadata: Metadata = {
  title: "Clients | EatzHub Admin",
  description: "Manage customers",
}

export default function ClientsPage() {
  return <AdminClientsClient />
}
