// Simple in-memory cache for development
// In production, use Redis or similar
class SimpleCache {
  private cache = new Map<string, { data: any; expires: number }>()

  set(key: string, data: any, ttlSeconds = 300): void {
    const expires = Date.now() + ttlSeconds * 1000
    this.cache.set(key, { data, expires })
  }

  get(key: string): any | null {
    const item = this.cache.get(key)
    if (!item) return null

    if (Date.now() > item.expires) {
      this.cache.delete(key)
      return null
    }

    return item.data
  }

  delete(key: string): void {
    this.cache.delete(key)
  }

  clear(): void {
    this.cache.clear()
  }

  // Clean up expired entries
  cleanup(): void {
    const now = Date.now()
    for (const [key, item] of this.cache.entries()) {
      if (now > item.expires) {
        this.cache.delete(key)
      }
    }
  }
}

export const cache = new SimpleCache()

// Cache cleanup every 5 minutes
if (typeof window === "undefined") {
  setInterval(
    () => {
      cache.cleanup()
    },
    5 * 60 * 1000,
  )
}

// Cache helper functions
export function getCachedData<T>(key: string): T | null {
  return cache.get(key)
}

export function setCachedData<T>(key: string, data: T, ttlSeconds = 300): void {
  cache.set(key, data, ttlSeconds)
}

export function invalidateCache(pattern: string): void {
  // Simple pattern matching for cache invalidation
  const keys = Array.from((cache as any).cache.keys())
  keys.forEach((key) => {
    if (key.includes(pattern)) {
      cache.delete(key)
    }
  })
}

// Memoization decorator
export function memoize<T extends (...args: any[]) => any>(
  fn: T,
  keyGenerator?: (...args: Parameters<T>) => string,
  ttlSeconds = 300,
): T {
  return ((...args: Parameters<T>) => {
    const key = keyGenerator ? keyGenerator(...args) : JSON.stringify(args)
    const cacheKey = `memoize:${fn.name}:${key}`

    const cached = getCachedData(cacheKey)
    if (cached !== null) {
      return cached
    }

    const result = fn(...args)
    setCachedData(cacheKey, result, ttlSeconds)
    return result
  }) as T
}
