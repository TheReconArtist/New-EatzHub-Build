import { z } from "zod"

// Input validation schemas
export const emailSchema = z.string().email("Invalid email address")

export const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .regex(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
    "Password must contain at least one uppercase letter, one lowercase letter, and one number",
  )

export const phoneSchema = z
  .string()
  .regex(/^\+?[\d\s\-$$$$]+$/, "Invalid phone number format")
  .min(10, "Phone number must be at least 10 digits")

export const restaurantNameSchema = z
  .string()
  .min(2, "Restaurant name must be at least 2 characters")
  .max(100, "Restaurant name must be less than 100 characters")
  .regex(/^[a-zA-Z0-9\s\-'&.]+$/, "Restaurant name contains invalid characters")

export const addressSchema = z
  .string()
  .min(10, "Address must be at least 10 characters")
  .max(200, "Address must be less than 200 characters")

export const priceSchema = z.number().min(0, "Price must be positive").max(1000, "Price must be less than $1000")

export const menuItemSchema = z.object({
  name: z.string().min(1, "Item name is required").max(100, "Item name too long"),
  description: z.string().max(500, "Description too long").optional(),
  price: priceSchema,
  category_id: z.string().uuid("Invalid category ID"),
  is_vegetarian: z.boolean().optional(),
  is_vegan: z.boolean().optional(),
  is_gluten_free: z.boolean().optional(),
  is_spicy: z.boolean().optional(),
  calories: z.number().min(0).max(5000).optional(),
  allergens: z.array(z.string()).optional(),
})

export const orderSchema = z.object({
  restaurant_id: z.string().uuid("Invalid restaurant ID"),
  items: z
    .array(
      z.object({
        menu_item_id: z.string().uuid("Invalid menu item ID"),
        quantity: z.number().min(1, "Quantity must be at least 1").max(50, "Quantity too high"),
        special_instructions: z.string().max(200, "Special instructions too long").optional(),
      }),
    )
    .min(1, "Order must contain at least one item"),
  delivery_address: addressSchema,
  phone: phoneSchema,
  special_instructions: z.string().max(500, "Special instructions too long").optional(),
})

// Sanitization functions
export function sanitizeHtml(input: string): string {
  return input
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;")
}

export function sanitizeInput(input: string): string {
  return input.trim().replace(/[<>]/g, "")
}

// Rate limiting helper
export function createRateLimiter(windowMs: number, maxRequests: number) {
  const requests = new Map<string, { count: number; resetTime: number }>()

  return function isRateLimited(identifier: string): boolean {
    const now = Date.now()
    const windowStart = now - windowMs

    // Clean up old entries
    for (const [key, value] of requests.entries()) {
      if (value.resetTime < windowStart) {
        requests.delete(key)
      }
    }

    const current = requests.get(identifier)
    if (!current) {
      requests.set(identifier, { count: 1, resetTime: now + windowMs })
      return false
    }

    if (current.resetTime < now) {
      requests.set(identifier, { count: 1, resetTime: now + windowMs })
      return false
    }

    if (current.count >= maxRequests) {
      return true
    }

    current.count++
    return false
  }
}

// CSRF protection
export function generateCSRFToken(): string {
  return crypto.randomUUID()
}

export function validateCSRFToken(token: string, sessionToken: string): boolean {
  return token === sessionToken && token.length > 0
}
