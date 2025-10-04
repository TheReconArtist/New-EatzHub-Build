"use client"

import { useState, useEffect } from "react"
import { AdminSidebar } from "./admin-sidebar"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, MapPin, Phone, Mail } from "lucide-react"

interface Driver {
  id: string
  name: string
  email: string
  phone: string
  status: "active" | "offline" | "busy"
  vehicle_type: string
  rating: number
  total_deliveries: number
  earnings_today: number
  current_location?: { lat: number; lng: number }
}

export function AdminDriversClient() {
  const [drivers, setDrivers] = useState<Driver[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDrivers()
  }, [statusFilter])

  const fetchDrivers = async () => {
    setLoading(true)
    try {
      const response = await fetch(`/api/admin/drivers?status=${statusFilter}`)
      const data = await response.json()
      setDrivers(data.drivers || [])
    } catch (error) {
      console.error("Failed to fetch drivers:", error)
    } finally {
      setLoading(false)
    }
  }

  const filteredDrivers = drivers.filter(
    (driver) =>
      driver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      driver.email.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500"
      case "busy":
        return "bg-yellow-500"
      case "offline":
        return "bg-gray-400"
      default:
        return "bg-gray-400"
    }
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-700">
      <AdminSidebar />

      <div className="flex-1 p-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Drivers</h1>
            <p className="text-indigo-100">Manage delivery drivers</p>
          </div>
          <div className="flex items-center gap-4">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border-0 bg-white/10 px-4 py-2 text-white backdrop-blur-sm"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="busy">Busy</option>
              <option value="offline">Offline</option>
            </select>
          </div>
        </div>

        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <Input
              type="text"
              placeholder="Search drivers by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/60 backdrop-blur-sm"
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {loading ? (
            <div className="col-span-full text-center text-white">Loading drivers...</div>
          ) : filteredDrivers.length === 0 ? (
            <div className="col-span-full text-center text-white">No drivers found</div>
          ) : (
            filteredDrivers.map((driver) => (
              <div key={driver.id} className="rounded-xl bg-white p-6 shadow-lg">
                <div className="mb-4 flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{driver.name}</h3>
                    <p className="text-sm text-gray-500">{driver.vehicle_type}</p>
                  </div>
                  <Badge className={`${getStatusColor(driver.status)} text-white`}>{driver.status}</Badge>
                </div>

                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    <span>{driver.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    <span>{driver.phone}</span>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 border-t pt-4">
                  <div>
                    <p className="text-xs text-gray-500">Rating</p>
                    <p className="text-lg font-semibold text-gray-900">⭐ {driver.rating}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Deliveries</p>
                    <p className="text-lg font-semibold text-gray-900">{driver.total_deliveries}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Today</p>
                    <p className="text-lg font-semibold text-green-600">${driver.earnings_today}</p>
                  </div>
                </div>

                <Button className="mt-4 w-full bg-transparent" variant="outline">
                  <MapPin className="mr-2 h-4 w-4" />
                  Track Location
                </Button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
