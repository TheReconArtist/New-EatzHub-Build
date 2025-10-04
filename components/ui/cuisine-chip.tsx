"use client"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface CuisineChipProps {
  name: string
  isSelected?: boolean
  onClick?: () => void
  className?: string
}

export function CuisineChip({ name, isSelected = false, onClick, className }: CuisineChipProps) {
  return (
    <Badge
      variant={isSelected ? "default" : "secondary"}
      className={cn(
        "cursor-pointer transition-colors hover:bg-primary hover:text-primary-foreground",
        isSelected && "bg-primary text-primary-foreground",
        className,
      )}
      onClick={onClick}
    >
      {name}
    </Badge>
  )
}
