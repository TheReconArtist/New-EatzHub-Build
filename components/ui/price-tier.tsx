import { cn } from "@/lib/utils"

interface PriceTierProps {
  tier: number
  className?: string
}

export function PriceTier({ tier, className }: PriceTierProps) {
  const maxTier = 4

  return (
    <div className={cn("flex items-center", className)}>
      {Array.from({ length: maxTier }, (_, i) => (
        <span key={i} className={cn("text-sm font-medium", i < tier ? "text-foreground" : "text-muted-foreground")}>
          $
        </span>
      ))}
    </div>
  )
}
