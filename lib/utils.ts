import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Format price in cents to currency string
 */
export function formatPrice(cents: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(cents / 100)
}

/**
 * Calculate delivery ETA range
 */
export function formatETA(minMinutes: number, maxMinutes: number): string {
  if (minMinutes === maxMinutes) {
    return `${minMinutes} min`
  }
  return `${minMinutes}-${maxMinutes} min`
}

/**
 * Format rating with one decimal place
 */
export function formatRating(rating: number): string {
  return rating.toFixed(1)
}

/**
 * Generate restaurant slug from name
 */
export function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

/**
 * Calculate order total with all fees
 */
export function calculateOrderTotal({
  subtotalCents,
  taxCents,
  deliveryFeeCents,
  serviceFeeCents,
  tipCents,
}: {
  subtotalCents: number
  taxCents: number
  deliveryFeeCents: number
  serviceFeeCents: number
  tipCents: number
}): number {
  return subtotalCents + taxCents + deliveryFeeCents + serviceFeeCents + tipCents
}

/**
 * Safe JSON parse with fallback
 */
export function safeJsonParse<T>(json: string, fallback: T): T {
  try {
    return JSON.parse(json) as T
  } catch {
    return fallback
  }
}

/**
 * Debounce function for search inputs
 */
export function debounce<T extends (...args: any[]) => any>(func: T, wait: number): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout
  return (...args: Parameters<T>) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

/**
 * Check if restaurant is currently open
 */
export function isRestaurantOpen(hoursJson: any): boolean {
  if (!hoursJson) return true // Default to open if no hours specified

  const now = new Date()
  const dayOfWeek = now.getDay() // 0 = Sunday, 1 = Monday, etc.
  const currentTime = now.getHours() * 100 + now.getMinutes() // HHMM format

  const dayNames = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"]
  const todayHours = hoursJson[dayNames[dayOfWeek]]

  if (!todayHours || !todayHours.open || !todayHours.close) {
    return false // Closed if no hours for today
  }

  const openTime = Number.parseInt(todayHours.open.replace(":", ""))
  const closeTime = Number.parseInt(todayHours.close.replace(":", ""))

  // Handle overnight hours (e.g., 22:00 - 02:00)
  if (closeTime < openTime) {
    return currentTime >= openTime || currentTime <= closeTime
  }

  return currentTime >= openTime && currentTime <= closeTime
}
