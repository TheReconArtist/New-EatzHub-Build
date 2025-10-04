import type { Metadata } from "next"
import { AdminFinancesClient } from "@/components/admin/admin-finances-client"

export const metadata: Metadata = {
  title: "Finances | EatzHub Admin",
  description: "Financial overview and reports",
}

export default function FinancesPage() {
  return <AdminFinancesClient />
}
