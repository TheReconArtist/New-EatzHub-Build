import { Suspense } from "react"
import { DashboardMetrics } from "@/components/dashboard/metrics"
import { RealtimeMap } from "@/components/dashboard/realtime-map"

export const metadata = {
  title: "Dashboard | EatzHub Admin",
  description: "Admin dashboard for EatzHub food delivery platform",
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-700 p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white">DASHBOARD</h1>
      </div>

      <Suspense fallback={<MetricsSkeleton />}>
        <DashboardMetrics />
      </Suspense>

      <div className="mt-8 bg-white rounded-2xl p-6 shadow-lg">
        <div className="mb-4">
          <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide">REALTIME MAP</h2>
          <h3 className="text-2xl font-bold text-gray-900 mt-1">Delivery activities</h3>
        </div>
        <Suspense fallback={<div className="h-96 bg-gray-100 rounded-lg animate-pulse" />}>
          <RealtimeMap />
        </Suspense>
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
