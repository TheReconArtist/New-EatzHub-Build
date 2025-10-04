import type { Metadata } from "next"
import { AdminReviewsClient } from "@/components/admin/admin-reviews-client"

export const metadata: Metadata = {
  title: "Reviews | EatzHub Admin",
  description: "Manage customer reviews",
}

export default function ReviewsPage() {
  return <AdminReviewsClient />
}
