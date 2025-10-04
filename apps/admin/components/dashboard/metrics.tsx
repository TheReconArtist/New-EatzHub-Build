"use client"

import { useEffect, useState } from "react"
import { ShoppingCart, TrendingUp, Store, Users, Truck, BarChart3, Percent, Database } from "lucide-react"

interface DashboardData {
  orders: number
  salesVolume: number
  restaurants: number
  views: number
  deliveryFee: number
  staticFee: number
  dynamicFee: number
  totalFee: number
}

export function DashboardMetrics() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/dashboard/metrics`)
      .then((res) => res.json())
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading || !data) {
    return <MetricsSkeleton />
  }

  const metrics = [
    {
      title: "ORDERS ( 30 DAYS )",
      value: data.orders.toString(),
      icon: ShoppingCart,
      iconBg: "bg-yellow-400",
      iconColor: "text-white",
    },
    {
      title: "SALES VOLUME ( 30 DAYS )",
      value: `$${data.salesVolume.toFixed(2)}`,
      icon: TrendingUp,
      iconBg: "bg-emerald-400",
      iconColor: "text-white",
    },
    {
      title: "NUMBER OF RESTAURANTS",
      value: `${data.restaurants} restaurants`,
      icon: Store,
      iconBg: "bg-red-400",
      iconColor: "text-white",
    },
    {
      title: "VIEWS",
      value: `${data.views.toLocaleString()} views`,
      icon: Users,
      iconBg: "bg-cyan-400",
      iconColor: "text-white",
    },
    {
      title: "DELIVERY FEE ( 30 DAYS )",
      value: `$${data.deliveryFee.toFixed(2)}`,
      icon: Truck,
      iconBg: "bg-yellow-400",
      iconColor: "text-white",
    },
    {
      title: "STATIC FEE ( 30 DAYS )",
      value: `$${data.staticFee.toFixed(2)}`,
      icon: BarChart3,
      iconBg: "bg-red-400",
      iconColor: "text-white",
    },
    {
      title: "DYNAMIC FEE ( 30 DAYS )",
      value: `$${data.dynamicFee.toFixed(2)}`,
      icon: Percent,
      iconBg: "bg-orange-400",
      iconColor: "text-white",
    },
    {
      title: "TOTAL FEE ( 30 DAYS )",
      value: `$${data.totalFee.toFixed(2)}`,
      icon: Database,
      iconBg: "bg-cyan-400",
      iconColor: "text-white",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {metrics.map((metric, index) => (
        <MetricCard key={index} {...metric} />
      ))}
    </div>
  )
}

function MetricCard({
  title,
  value,
  icon: Icon,
  iconBg,
  iconColor,
}: {
  title: string
  value: string
  icon: any
  iconBg: string
  iconColor: string
}) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">{title}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
        </div>
        <div className={`${iconBg} rounded-full p-4`}>
          <Icon className={`w-8 h-8 ${iconColor}`} />
        </div>
      </div>
    </div>
  )
}

function MetricsSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="bg-white rounded-2xl p-6 shadow-lg animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/2 mb-4" />
          <div className="h-8 bg-gray-200 rounded w-1/3" />
        </div>
      ))}
    </div>
  )
}
