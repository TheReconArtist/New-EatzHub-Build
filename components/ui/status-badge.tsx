import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Clock, CheckCircle, ChefHat, Truck, MapPin, XCircle } from "lucide-react"

type OrderStatus = "CREATED" | "CONFIRMED" | "PREPARING" | "PICKED_UP" | "ARRIVING" | "DELIVERED" | "CANCELLED"

interface StatusBadgeProps {
  status: OrderStatus
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = {
    CREATED: {
      icon: Clock,
      text: "Order Placed",
      variant: "secondary" as const,
      className: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    },
    CONFIRMED: {
      icon: CheckCircle,
      text: "Confirmed",
      variant: "secondary" as const,
      className: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    },
    PREPARING: {
      icon: ChefHat,
      text: "Preparing",
      variant: "secondary" as const,
      className: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
    },
    PICKED_UP: {
      icon: Truck,
      text: "Picked Up",
      variant: "secondary" as const,
      className: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
    },
    ARRIVING: {
      icon: MapPin,
      text: "Arriving",
      variant: "secondary" as const,
      className: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200",
    },
    DELIVERED: {
      icon: CheckCircle,
      text: "Delivered",
      variant: "secondary" as const,
      className: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    },
    CANCELLED: {
      icon: XCircle,
      text: "Cancelled",
      variant: "secondary" as const,
      className: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
    },
  }

  const { icon: Icon, text, variant, className: statusClassName } = config[status]

  return (
    <Badge variant={variant} className={cn(statusClassName, className)}>
      <Icon className="mr-1 h-3 w-3" />
      {text}
    </Badge>
  )
}
