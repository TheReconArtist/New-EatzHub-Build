"use client"

import { useState, useEffect } from "react"
import { AdminSidebar } from "./admin-sidebar"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Star, ThumbsUp, Flag } from "lucide-react"

interface Review {
  id: string
  customer_name: string
  restaurant_name: string
  rating: number
  comment: string
  created_at: string
  status: "approved" | "pending" | "flagged"
  helpful_count: number
}

export function AdminReviewsClient() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [filterRating, setFilterRating] = useState<string>("all")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchReviews()
  }, [filterRating])

  const fetchReviews = async () => {
    setLoading(true)
    try {
      const response = await fetch(`/api/admin/reviews?rating=${filterRating}`)
      const data = await response.json()
      setReviews(data.reviews || [])
    } catch (error) {
      console.error("Failed to fetch reviews:", error)
    } finally {
      setLoading(false)
    }
  }

  const filteredReviews = reviews.filter(
    (review) =>
      review.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      review.restaurant_name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star key={i} className={`h-4 w-4 ${i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
    ))
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-700">
      <AdminSidebar />

      <div className="flex-1 p-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Reviews</h1>
            <p className="text-indigo-100">Manage customer feedback</p>
          </div>
          <select
            value={filterRating}
            onChange={(e) => setFilterRating(e.target.value)}
            className="rounded-lg border-0 bg-white/10 px-4 py-2 text-white backdrop-blur-sm"
          >
            <option value="all">All Ratings</option>
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
            <option value="2">2 Stars</option>
            <option value="1">1 Star</option>
          </select>
        </div>

        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <Input
              type="text"
              placeholder="Search reviews..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/60 backdrop-blur-sm"
            />
          </div>
        </div>

        <div className="space-y-4">
          {loading ? (
            <div className="text-center text-white">Loading reviews...</div>
          ) : filteredReviews.length === 0 ? (
            <div className="text-center text-white">No reviews found</div>
          ) : (
            filteredReviews.map((review) => (
              <div key={review.id} className="rounded-xl bg-white p-6 shadow-lg">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="mb-2 flex items-center gap-3">
                      <h3 className="font-semibold text-gray-900">{review.customer_name}</h3>
                      <span className="text-sm text-gray-500">→</span>
                      <span className="text-sm text-gray-600">{review.restaurant_name}</span>
                      <Badge
                        variant={
                          review.status === "approved"
                            ? "default"
                            : review.status === "pending"
                              ? "secondary"
                              : "destructive"
                        }
                      >
                        {review.status}
                      </Badge>
                    </div>
                    <div className="mb-3 flex items-center gap-1">
                      {renderStars(review.rating)}
                      <span className="ml-2 text-sm text-gray-500">
                        {new Date(review.created_at).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-gray-700">{review.comment}</p>
                    <div className="mt-3 flex items-center gap-2 text-sm text-gray-500">
                      <ThumbsUp className="h-4 w-4" />
                      <span>{review.helpful_count} found this helpful</span>
                    </div>
                  </div>
                  <button className="text-gray-400 hover:text-red-500">
                    <Flag className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
