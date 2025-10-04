import { Truck, Clock } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface DeliveryBadgeProps {
  type: "free" | "paid" | "fast"
  value?: string
  className?: string
}

export function DeliveryBadge({ type, value, className }: DeliveryBadgeProps) {
  const config = {
    free: {
      icon: Truck,
      text: "Free delivery",
      variant: "secondary" as const,
      className: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    },
    paid: {
      icon: Truck,
      text: value || "Delivery",
      variant: "outline" as const,
      className: "",
    },
    fast: {
      icon: Clock,
      text: value || "Fast delivery",
      variant: "secondary" as const,
      className: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
    },
  }

  const { icon: Icon, text, variant, className: typeClassName } = config[type]

  return (
    <Badge variant={variant} className={cn(typeClassName, className)}>
      <Icon className="mr-1 h-3 w-3" />
      {text}
    </Badge>
  )
}
