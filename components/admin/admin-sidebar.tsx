"use client"

import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  ShoppingBag,
  Radio,
  Truck,
  Users,
  Star,
  Store,
  DollarSign,
  FolderOpen,
  Settings,
} from "lucide-react"

interface AdminSidebarProps {
  activeSection: string
  onSectionChange: (section: string) => void
}

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "orders", label: "Orders", icon: ShoppingBag },
  { id: "live-orders", label: "Live Orders", icon: Radio, badge: true },
  { id: "drivers", label: "Drivers", icon: Truck },
  { id: "clients", label: "Clients", icon: Users },
  { id: "reviews", label: "Reviews", icon: Star },
  { id: "restaurants", label: "Restaurants", icon: Store },
  { id: "finances", label: "Finances", icon: DollarSign },
  { id: "resources", label: "Resources", icon: FolderOpen, hasSubmenu: true },
  { id: "system", label: "System", icon: Settings, hasSubmenu: true },
]

export function AdminSidebar({ activeSection, onSectionChange }: AdminSidebarProps) {
  return (
    <div className="w-64 bg-white/95 backdrop-blur-sm flex flex-col">
      {/* Logo */}
      <div className="h-16 flex items-center justify-center border-b">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">e</span>
          </div>
          <span className="font-bold text-gray-800">
            EATZ
            <br />
            HUB
          </span>
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 py-6 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-6 py-3 text-left transition-colors relative",
                activeSection === item.id ? "text-teal-600 bg-teal-50" : "text-gray-600 hover:bg-gray-50",
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="font-medium">{item.label}</span>
              {item.badge && <span className="ml-auto w-2 h-2 bg-red-500 rounded-full" />}
              {item.hasSubmenu && <span className="ml-auto text-gray-400">›</span>}
            </button>
          )
        })}
      </nav>

      {/* Version Info */}
      <div className="p-6 border-t text-xs text-gray-500">
        <div>VERSION 3.6.0</div>
        <div>{new Date().toLocaleString()}</div>
      </div>
    </div>
  )
}
