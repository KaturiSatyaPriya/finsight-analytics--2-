"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { PieChartIcon, AlertTriangle, Download } from "lucide-react"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts"

const expenseData = [
  { name: "Marketing", value: 28500, color: "#ef4444", percentage: 32 },
  { name: "Salaries", value: 25200, color: "#3b82f6", percentage: 28 },
  { name: "Software", value: 15800, color: "#10b981", percentage: 18 },
  { name: "Office", value: 12400, color: "#f59e0b", percentage: 14 },
  { name: "Travel", value: 7300, color: "#8b5cf6", percentage: 8 },
]

const monthlyExpenses = [
  { month: "Jan", marketing: 22000, salaries: 25000, software: 12000, office: 8000, travel: 5000 },
  { month: "Feb", marketing: 25000, salaries: 25000, software: 13000, office: 9000, travel: 6000 },
  { month: "Mar", marketing: 27000, salaries: 25200, software: 14000, office: 10000, travel: 6500 },
  { month: "Apr", marketing: 26000, salaries: 25200, software: 15000, office: 11000, travel: 7000 },
  { month: "May", marketing: 29000, salaries: 25200, software: 15500, office: 12000, travel: 7500 },
  { month: "Jun", marketing: 28500, salaries: 25200, software: 15800, office: 12400, travel: 7300 },
]

interface ExpenseChartProps {
  detailed?: boolean
}

export function ExpenseChart({ detailed = false }: ExpenseChartProps) {
  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="flex items-center gap-2">
            <PieChartIcon className="h-5 w-5 text-red-600" />
            Expense Breakdown
          </CardTitle>
          <CardDescription>Category-wise spending analysis with alerts</CardDescription>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="destructive" className="bg-red-100 text-red-700">
            <AlertTriangle className="h-3 w-3 mr-1" />
            Budget Alert
          </Badge>
          {detailed && (
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {detailed ? (
          <div className="space-y-6">
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyExpenses}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} className="text-xs" />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    className="text-xs"
                    tickFormatter={(value) => `$${value / 1000}k`}
                  />
                  <Tooltip
                    formatter={(value: number) => [`$${value.toLocaleString()}`, ""]}
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e2e8f0",
                      borderRadius: "8px",
                      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                    }}
                  />
                  <Bar dataKey="marketing" stackId="a" fill="#ef4444" />
                  <Bar dataKey="salaries" stackId="a" fill="#3b82f6" />
                  <Bar dataKey="software" stackId="a" fill="#10b981" />
                  <Bar dataKey="office" stackId="a" fill="#f59e0b" />
                  <Bar dataKey="travel" stackId="a" fill="#8b5cf6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-5 gap-4">
              {expenseData.map((item, index) => (
                <div key={index} className="text-center p-3 rounded-lg bg-muted/50">
                  <div className="w-4 h-4 rounded-full mx-auto mb-2" style={{ backgroundColor: item.color }} />
                  <div className="font-medium text-sm">{item.name}</div>
                  <div className="text-xs text-muted-foreground">${item.value.toLocaleString()}</div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-6">
            <div className="h-64 w-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={expenseData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {expenseData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => [`$${value.toLocaleString()}`, "Amount"]}
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e2e8f0",
                      borderRadius: "8px",
                      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 space-y-3">
              {expenseData.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="font-medium">{item.name}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">${item.value.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">{item.percentage}%</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
