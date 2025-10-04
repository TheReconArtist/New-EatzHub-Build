"use client"

import { useState, useEffect } from "react"
import { AdminSidebar } from "./admin-sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { DollarSign, TrendingUp, TrendingDown, Download, CreditCard, Wallet } from "lucide-react"

interface FinancialMetrics {
  total_revenue: number
  platform_fees: number
  restaurant_payouts: number
  driver_payouts: number
  pending_settlements: number
  revenue_growth: number
}

export function AdminFinancesClient() {
  const [metrics, setMetrics] = useState<FinancialMetrics | null>(null)
  const [loading, setLoading] = useState(true)
  const [period, setPeriod] = useState("30d")

  useEffect(() => {
    fetchFinancialMetrics()
  }, [period])

  const fetchFinancialMetrics = async () => {
    setLoading(true)
    try {
      const response = await fetch(`/api/admin/finances?period=${period}`)
      const data = await response.json()
      setMetrics(data.metrics)
    } catch (error) {
      console.error("Failed to fetch financial metrics:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-700">
      <AdminSidebar />

      <div className="flex-1 p-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Finances</h1>
            <p className="text-indigo-100">Financial overview and reports</p>
          </div>
          <div className="flex items-center gap-4">
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="rounded-lg border-0 bg-white/10 px-4 py-2 text-white backdrop-blur-sm"
            >
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
              <option value="1y">Last Year</option>
            </select>
            <Button className="bg-white text-indigo-600 hover:bg-white/90">
              <Download className="mr-2 h-4 w-4" />
              Export Report
            </Button>
          </div>
        </div>

        {loading ? (
          <div className="text-center text-white">Loading financial data...</div>
        ) : metrics ? (
          <>
            <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Total Revenue</p>
                    <p className="text-3xl font-bold text-gray-900">${metrics.total_revenue.toLocaleString()}</p>
                    <div className="mt-2 flex items-center gap-1 text-sm text-green-600">
                      <TrendingUp className="h-4 w-4" />
                      <span>+{metrics.revenue_growth}%</span>
                    </div>
                  </div>
                  <div className="rounded-full bg-green-100 p-3">
                    <DollarSign className="h-6 w-6 text-green-600" />
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Platform Fees</p>
                    <p className="text-3xl font-bold text-gray-900">${metrics.platform_fees.toLocaleString()}</p>
                    <p className="mt-2 text-sm text-gray-500">Commission earned</p>
                  </div>
                  <div className="rounded-full bg-blue-100 p-3">
                    <CreditCard className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Pending Settlements</p>
                    <p className="text-3xl font-bold text-gray-900">${metrics.pending_settlements.toLocaleString()}</p>
                    <p className="mt-2 text-sm text-gray-500">Awaiting payout</p>
                  </div>
                  <div className="rounded-full bg-yellow-100 p-3">
                    <Wallet className="h-6 w-6 text-yellow-600" />
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Restaurant Payouts</p>
                    <p className="text-3xl font-bold text-gray-900">${metrics.restaurant_payouts.toLocaleString()}</p>
                    <p className="mt-2 text-sm text-gray-500">Paid to restaurants</p>
                  </div>
                  <div className="rounded-full bg-purple-100 p-3">
                    <TrendingDown className="h-6 w-6 text-purple-600" />
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Driver Payouts</p>
                    <p className="text-3xl font-bold text-gray-900">${metrics.driver_payouts.toLocaleString()}</p>
                    <p className="mt-2 text-sm text-gray-500">Paid to drivers</p>
                  </div>
                  <div className="rounded-full bg-orange-100 p-3">
                    <TrendingDown className="h-6 w-6 text-orange-600" />
                  </div>
                </div>
              </Card>
            </div>

            <Card className="p-6">
              <h2 className="mb-4 text-xl font-semibold text-gray-900">Revenue Breakdown</h2>
              <div className="space-y-4">
                <div>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-gray-600">Platform Fees</span>
                    <span className="font-semibold text-gray-900">${metrics.platform_fees.toLocaleString()}</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-gray-200">
                    <div
                      className="h-2 rounded-full bg-blue-600"
                      style={{ width: `${(metrics.platform_fees / metrics.total_revenue) * 100}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-gray-600">Restaurant Payouts</span>
                    <span className="font-semibold text-gray-900">${metrics.restaurant_payouts.toLocaleString()}</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-gray-200">
                    <div
                      className="h-2 rounded-full bg-purple-600"
                      style={{ width: `${(metrics.restaurant_payouts / metrics.total_revenue) * 100}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-gray-600">Driver Payouts</span>
                    <span className="font-semibold text-gray-900">${metrics.driver_payouts.toLocaleString()}</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-gray-200">
                    <div
                      className="h-2 rounded-full bg-orange-600"
                      style={{ width: `${(metrics.driver_payouts / metrics.total_revenue) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </Card>
          </>
        ) : (
          <div className="text-center text-white">No financial data available</div>
        )}
      </div>
    </div>
  )
}
