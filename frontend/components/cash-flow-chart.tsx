"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Activity, TrendingUp } from "lucide-react"
import {
  ComposedChart,
  Area,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts"

const cashFlowData = [
  { month: "Jan", inflow: 85000, outflow: 72000, net: 13000 },
  { month: "Feb", inflow: 92000, outflow: 78000, net: 14000 },
  { month: "Mar", inflow: 78000, outflow: 85000, net: -7000 },
  { month: "Apr", inflow: 105000, outflow: 79000, net: 26000 },
  { month: "May", inflow: 118000, outflow: 89000, net: 29000 },
  { month: "Jun", inflow: 124500, outflow: 89200, net: 35300 },
]

export function CashFlowChart() {
  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-blue-600" />
            Cash Flow Analysis
          </CardTitle>
          <CardDescription>Monthly inflow vs outflow with net position</CardDescription>
        </div>
        <Badge variant="secondary" className="bg-blue-100 text-blue-700">
          <TrendingUp className="h-3 w-3 mr-1" />
          Positive Trend
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={cashFlowData}>
              <defs>
                <linearGradient id="inflowGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="outflowGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} className="text-xs" />
              <YAxis
                axisLine={false}
                tickLine={false}
                className="text-xs"
                tickFormatter={(value) => `$${value / 1000}k`}
              />
              <Tooltip
                formatter={(value: number, name: string) => [
                  `$${value.toLocaleString()}`,
                  name === "inflow" ? "Cash Inflow" : name === "outflow" ? "Cash Outflow" : "Net Cash Flow",
                ]}
                labelFormatter={(label) => `Month: ${label}`}
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                }}
              />
              <ReferenceLine y={0} stroke="#6b7280" strokeDasharray="2 2" />
              <Area type="monotone" dataKey="inflow" fill="url(#inflowGradient)" stroke="#10b981" strokeWidth={2} />
              <Area type="monotone" dataKey="outflow" fill="url(#outflowGradient)" stroke="#ef4444" strokeWidth={2} />
              <Bar
                dataKey="net"
                fill={(entry: any) => (entry.net >= 0 ? "#3b82f6" : "#f59e0b")}
                radius={[2, 2, 0, 0]}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-4 pt-4 border-t">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">$124.5k</div>
            <div className="text-sm text-muted-foreground">Total Inflow</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600">$89.2k</div>
            <div className="text-sm text-muted-foreground">Total Outflow</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">$35.3k</div>
            <div className="text-sm text-muted-foreground">Net Position</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
