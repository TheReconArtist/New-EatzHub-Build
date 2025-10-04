"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star, ThumbsUp } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

interface ReviewCardProps {
  review: {
    id: string
    user_name: string
    user_avatar?: string
    rating: number
    comment: string
    created_at: string
    helpful_count: number
    order_items?: string[]
  }
}

export function ReviewCard({ review }: ReviewCardProps) {
  const initials = review.user_name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()

  return (
    <Card className="border-0 shadow-sm">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <Avatar className="h-10 w-10">
            <AvatarImage src={review.user_avatar || "/placeholder.svg"} alt={review.user_name} />
            <AvatarFallback className="bg-primary/10 text-primary font-medium">{initials}</AvatarFallback>
          </Avatar>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h4 className="font-medium text-sm">{review.user_name}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex items-center">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${
                          i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(review.created_at), { addSuffix: true })}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-sm text-foreground mb-3 leading-relaxed">{review.comment}</p>

            {review.order_items && review.order_items.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-3">
                {review.order_items.slice(0, 3).map((item, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {item}
                  </Badge>
                ))}
                {review.order_items.length > 3 && (
                  <Badge variant="outline" className="text-xs">
                    +{review.order_items.length - 3} more
                  </Badge>
                )}
              </div>
            )}

            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <button className="flex items-center gap-1 hover:text-foreground transition-colors">
                <ThumbsUp className="h-3 w-3" />
                <span>Helpful ({review.helpful_count})</span>
              </button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
