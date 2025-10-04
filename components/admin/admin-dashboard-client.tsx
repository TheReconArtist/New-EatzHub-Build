"use client"

import { useState } from "react"
import { AdminSidebar } from "./admin-sidebar"
import { AdminMetrics } from "./admin-metrics"
import { AdminRealtimeMap } from "./admin-realtime-map"
import { Globe, Power } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface AdminDashboardClientProps {
  metrics: {
    orders30d: number
    salesVolume30d: number
    totalRestaurants: number
    views: number
    deliveryFee30d: number
    staticFee30d: number
    dynamicFee30d: number
    totalFee30d: number
  }
  profile: any
}

export function AdminDashboardClient({ metrics, profile }: AdminDashboardClientProps) {
  const [activeSection, setActiveSection] = useState("dashboard")

  return (
    <div className="flex h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-700">
      {/* Sidebar */}
      <AdminSidebar activeSection={activeSection} onSectionChange={setActiveSection} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="h-16 flex items-center justify-between px-8 text-white">
          <h1 className="text-2xl font-bold uppercase tracking-wide">Dashboard</h1>

          <div className="flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-white hover:bg-white/10">
                  <Globe className="h-4 w-4 mr-2" />
                  English
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>English</DropdownMenuItem>
                <DropdownMenuItem>Spanish</DropdownMenuItem>
                <DropdownMenuItem>French</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-white hover:bg-white/10">
                  <Power className="h-5 w-5 mr-2" />
                  Admin {profile?.full_name || "Admin"}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuItem>Logout</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8">
          {activeSection === "dashboard" && (
            <div className="space-y-6">
              <AdminMetrics metrics={metrics} />
              <AdminRealtimeMap />
            </div>
          )}

          {activeSection === "orders" && (
            <div className="bg-white rounded-lg p-8">
              <h2 className="text-2xl font-bold mb-4">Orders Management</h2>
              <p className="text-muted-foreground">Orders management interface coming soon...</p>
            </div>
          )}

          {activeSection === "live-orders" && (
            <div className="bg-white rounded-lg p-8">
              <h2 className="text-2xl font-bold mb-4">Live Orders</h2>
              <p className="text-muted-foreground">Real-time order tracking coming soon...</p>
            </div>
          )}

          {/* Add more sections as needed */}
        </div>
      </div>
    </div>
  )
}
