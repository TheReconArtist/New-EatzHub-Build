"use client"

import { Minus, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface QuantitySelectorProps {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  size?: "sm" | "md" | "lg"
  className?: string
}

export function QuantitySelector({
  value,
  onChange,
  min = 0,
  max = 99,
  size = "md",
  className,
}: QuantitySelectorProps) {
  const sizeClasses = {
    sm: "h-6 w-6",
    md: "h-8 w-8",
    lg: "h-10 w-10",
  }

  const textSizeClasses = {
    sm: "text-xs min-w-[2rem]",
    md: "text-sm min-w-[2.5rem]",
    lg: "text-base min-w-[3rem]",
  }

  const handleDecrease = () => {
    if (value > min) {
      onChange(value - 1)
    }
  }

  const handleIncrease = () => {
    if (value < max) {
      onChange(value + 1)
    }
  }

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Button
        variant="outline"
        size="sm"
        className={cn(sizeClasses[size], "p-0")}
        onClick={handleDecrease}
        disabled={value <= min}
      >
        <Minus className="h-3 w-3" />
        <span className="sr-only">Decrease quantity</span>
      </Button>

      <span className={cn("text-center font-medium", textSizeClasses[size])}>{value}</span>

      <Button
        variant="outline"
        size="sm"
        className={cn(sizeClasses[size], "p-0")}
        onClick={handleIncrease}
        disabled={value >= max}
      >
        <Plus className="h-3 w-3" />
        <span className="sr-only">Increase quantity</span>
      </Button>
    </div>
  )
}
