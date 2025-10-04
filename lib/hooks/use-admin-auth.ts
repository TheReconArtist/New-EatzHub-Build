"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

interface AdminUser {
  id: string
  email: string
  full_name: string
  role: string
}

export function useAdminAuth() {
  const [user, setUser] = useState<AdminUser | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const response = await fetch("/api/admin/auth/me")
      if (response.ok) {
        const data = await response.json()
        setUser(data.user)
      } else {
        router.push("/auth/login")
      }
    } catch (error) {
      console.error("[v0] Auth check error:", error)
      router.push("/auth/login")
    } finally {
      setLoading(false)
    }
  }

  const login = async (email: string, password: string) => {
    const response = await fetch("/api/admin/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || "Login failed")
    }

    const data = await response.json()
    setUser(data.user)
    return data
  }

  const logout = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" })
    setUser(null)
    router.push("/auth/login")
  }

  return { user, loading, login, logout }
}
