"use client"

import { MapPin } from "lucide-react"

export function AdminRealtimeMap() {
  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
      <div className="mb-4">
        <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">REALTIME MAP</h3>
        <h2 className="text-2xl font-bold text-gray-800">Delivery activities</h2>
      </div>

      <div className="bg-gray-100 rounded-lg h-96 flex items-center justify-center">
        <div className="text-center">
          <MapPin className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 font-medium">Real-time delivery map</p>
          <p className="text-sm text-gray-400 mt-2">Live tracking coming soon</p>
        </div>
      </div>
    </div>
  )
}
