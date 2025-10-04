"use client"

import { Star } from "lucide-react"
import { cn } from "@/lib/utils"

interface RatingStarsProps {
  rating: number
  maxRating?: number
  size?: "sm" | "md" | "lg"
  showValue?: boolean
  className?: string
}

export function RatingStars({ rating, maxRating = 5, size = "md", showValue = false, className }: RatingStarsProps) {
  const sizeClasses = {
    sm: "h-3 w-3",
    md: "h-4 w-4",
    lg: "h-5 w-5",
  }

  const textSizeClasses = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
  }

  return (
    <div className={cn("flex items-center gap-1", className)}>
      <div className="flex items-center">
        {Array.from({ length: maxRating }, (_, i) => {
          const starValue = i + 1
          const isFilled = starValue <= Math.floor(rating)
          const isPartial = starValue === Math.ceil(rating) && rating % 1 !== 0

          return (
            <div key={i} className="relative">
              <Star className={cn(sizeClasses[size], "text-muted-foreground")} fill="currentColor" />
              {(isFilled || isPartial) && (
                <Star
                  className={cn(sizeClasses[size], "absolute inset-0 text-yellow-400")}
                  fill="currentColor"
                  style={{
                    clipPath: isPartial ? `inset(0 ${100 - (rating % 1) * 100}% 0 0)` : undefined,
                  }}
                />
              )}
            </div>
          )
        })}
      </div>
      {showValue && (
        <span className={cn("font-medium text-foreground", textSizeClasses[size])}>{rating.toFixed(1)}</span>
      )}
    </div>
  )
}
