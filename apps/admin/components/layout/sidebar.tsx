"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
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
import Image from "next/image"

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Orders", href: "/orders", icon: ShoppingBag },
  { name: "Live Orders", href: "/live-orders", icon: Radio, badge: true },
  { name: "Drivers", href: "/drivers", icon: Truck },
  { name: "Clients", href: "/clients", icon: Users },
  { name: "Reviews", href: "/reviews", icon: Star },
  { name: "Restaurants", href: "/restaurants", icon: Store },
  { name: "Finances", href: "/finances", icon: DollarSign },
  { name: "Resources", href: "/resources", icon: FolderOpen },
  { name: "System", href: "/system", icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-screen w-64 flex-col bg-white border-r border-gray-200">
      {/* Logo */}
      <div className="flex h-16 items-center px-6 border-b border-gray-200">
        <Image src="/images/eatzhub-icon-teal.png" alt="EatzHub" width={32} height={32} className="mr-2" />
        <span className="text-xl font-bold text-gray-900">EatzHub</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4 overflow-y-auto">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`
                flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors
                ${isActive ? "bg-teal-50 text-teal-600" : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"}
              `}
            >
              <item.icon className="h-5 w-5" />
              <span className="flex-1">{item.name}</span>
              {item.badge && <span className="h-2 w-2 rounded-full bg-red-500" />}
            </Link>
          )
        })}
      </nav>

      {/* Version info */}
      <div className="border-t border-gray-200 p-4 text-xs text-gray-500">
        <div>VERSION 3.6.0</div>
        <div className="mt-1">{new Date().toLocaleString()}</div>
      </div>
    </div>
  )
}
