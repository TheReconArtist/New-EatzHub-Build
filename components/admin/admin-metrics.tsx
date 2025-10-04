"use client"

import { ShoppingCart, TrendingUp, Eye, Truck, BarChart3, Percent, Database } from "lucide-react"

interface AdminMetricsProps {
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
}

export function AdminMetrics({ metrics }: AdminMetricsProps) {
  const metricCards = [
    {
      title: "ORDERS ( 30 DAYS )",
      value: metrics.orders30d.toString(),
      icon: ShoppingCart,
      iconBg: "bg-yellow-400",
    },
    {
      title: "SALES VOLUME ( 30 DAYS )",
      value: `$${metrics.salesVolume30d.toFixed(2)}`,
      icon: TrendingUp,
      iconBg: "bg-green-400",
    },
    {
      title: "NUMBER OF RESTAURANTS",
      value: `${metrics.totalRestaurants} restaurants`,
      icon: Store,
      iconBg: "bg-red-400",
    },
    {
      title: "VIEWS",
      value: `${metrics.views.toLocaleString()} views`,
      icon: Eye,
      iconBg: "bg-blue-400",
    },
    {
      title: "DELIVERY FEE ( 30 DAYS )",
      value: `$${metrics.deliveryFee30d.toFixed(2)}`,
      icon: Truck,
      iconBg: "bg-yellow-400",
    },
    {
      title: "STATIC FEE ( 30 DAYS )",
      value: `$${metrics.staticFee30d.toFixed(2)}`,
      icon: BarChart3,
      iconBg: "bg-red-400",
    },
    {
      title: "DYNAMIC FEE ( 30 DAYS )",
      value: `$${metrics.dynamicFee30d.toFixed(2)}`,
      icon: Percent,
      iconBg: "bg-orange-400",
    },
    {
      title: "TOTAL FEE ( 30 DAYS )",
      value: `$${metrics.totalFee30d.toFixed(2)}`,
      icon: Database,
      iconBg: "bg-cyan-400",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {metricCards.map((card, index) => {
        const Icon = card.icon
        return (
          <div key={index} className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-3">{card.title}</h3>
                <p className="text-3xl font-bold text-gray-800">{card.value}</p>
              </div>
              <div className={`${card.iconBg} rounded-full p-4`}>
                <Icon className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function Store({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
      />
    </svg>
  )
}
