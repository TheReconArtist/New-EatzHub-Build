"use client"

import { useEffect, useRef, useState } from "react"
import { io, type Socket } from "socket.io-client"

export function RealtimeMap() {
  const [deliveries, setDeliveries] = useState<any[]>([])
  const socketRef = useRef<Socket | null>(null)

  useEffect(() => {
    socketRef.current = io(process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000")

    socketRef.current.on("connect", () => {
      console.log("[v0] Connected to WebSocket")
      socketRef.current?.emit("subscribe:orders")
    })

    socketRef.current.on("delivery:update", (data) => {
      console.log("[v0] Delivery update received:", data)
      setDeliveries((prev) => [...prev, data])
    })

    return () => {
      socketRef.current?.disconnect()
    }
  }, [])

  return (
    <div className="relative h-96 bg-gray-100 rounded-lg overflow-hidden">
      {/* Placeholder for map - integrate with Google Maps or Mapbox */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="text-gray-400 mb-2">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
              />
            </svg>
          </div>
          <p className="text-gray-600 font-medium">Real-time delivery tracking</p>
          <p className="text-sm text-gray-500 mt-1">{deliveries.length} active deliveries</p>
        </div>
      </div>
    </div>
  )
}
