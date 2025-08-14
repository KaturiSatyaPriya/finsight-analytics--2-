"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts"
import { TrendingUp, Brain, Target, Calculator, Zap } from "lucide-react"

const baselineData = [
  { month: "Jul", revenue: 135000, expenses: 92000, profit: 43000 },
  { month: "Aug", revenue: 142000, expenses: 95000, profit: 47000 },
  { month: "Sep", revenue: 148000, expenses: 98000, profit: 50000 },
  { month: "Oct", revenue: 155000, expenses: 101000, profit: 54000 },
  { month: "Nov", revenue: 162000, expenses: 104000, profit: 58000 },
  { month: "Dec", revenue: 170000, expenses: 107000, profit: 63000 },
]

export function ForecastingPanel() {
  const [growthRate, setGrowthRate] = useState([15])
  const [marketingSpend, setMarketingSpend] = useState([5000])
  const [scenario, setScenario] = useState("optimistic")

  const calculateScenario = () => {
    const growth = growthRate[0] / 100
    const additionalSpend = marketingSpend[0]

    return baselineData.map((item) => ({
      ...item,
      revenue: Math.round(item.revenue * (1 + growth)),
      expenses: Math.round(item.expenses + additionalSpend),
      profit: Math.round(item.revenue * (1 + growth) - (item.expenses + additionalSpend)),
    }))
  }

  const scenarioData = calculateScenario()

  return (
    <div className="space-y-6">
      {/* Scenario Builder */}
      <Card className="border-0 shadow-lg bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5 text-blue-600" />
            What-If Scenario Builder
          </CardTitle>
          <CardDescription>Adjust parameters to see how changes affect your financial projections</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium">Revenue Growth Rate</Label>
                <div className="mt-2">
                  <Slider
                    value={growthRate}
                    onValueChange={setGrowthRate}
                    max={50}
                    min={-20}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>-20%</span>
                    <span className="font-medium">{growthRate[0]}%</span>
                    <span>+50%</span>
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium">Additional Marketing Spend</Label>
                <div className="mt-2">
                  <Slider
                    value={marketingSpend}
                    onValueChange={setMarketingSpend}
                    max={20000}
                    min={0}
                    step={500}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>$0</span>
                    <span className="font-medium">${marketingSpend[0].toLocaleString()}</span>
                    <span>$20k</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium">Scenario Presets</Label>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  <Button
                    variant={scenario === "conservative" ? "default" : "outline"}
                    size="sm"
                    onClick={() => {
                      setScenario("conservative")
                      setGrowthRate([5])
                      setMarketingSpend([2000])
                    }}
                  >
                    Conservative
                  </Button>
                  <Button
                    variant={scenario === "realistic" ? "default" : "outline"}
                    size="sm"
                    onClick={() => {
                      setScenario("realistic")
                      setGrowthRate([15])
                      setMarketingSpend([5000])
                    }}
                  >
                    Realistic
                  </Button>
                  <Button
                    variant={scenario === "optimistic" ? "default" : "outline"}
                    size="sm"
                    onClick={() => {
                      setScenario("optimistic")
                      setGrowthRate([25])
                      setMarketingSpend([8000])
                    }}
                  >
                    Optimistic
                  </Button>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-white dark:bg-slate-800 border">
                <h4 className="font-medium text-sm mb-2">Projected Impact</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Dec 2024 Revenue:</span>
                    <span className="font-medium text-green-600">
                      ${scenarioData[scenarioData.length - 1]?.revenue.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Dec 2024 Profit:</span>
                    <span className="font-medium text-blue-600">
                      ${scenarioData[scenarioData.length - 1]?.profit.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>ROI on Marketing:</span>
                    <span className="font-medium text-purple-600">
                      {(
                        ((scenarioData[scenarioData.length - 1]?.profit -
                          baselineData[baselineData.length - 1]?.profit) /
                          marketingSpend[0]) *
                        100
                      ).toFixed(1)}
                      %
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Forecast Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
              Revenue Forecast
            </CardTitle>
            <CardDescription>6-month revenue projection with scenario analysis</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={scenarioData}>
                  <defs>
                    <linearGradient id="revenueScenarioGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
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
                    formatter={(value: number) => [`$${value.toLocaleString()}`, "Revenue"]}
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e2e8f0",
                      borderRadius: "8px",
                      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#10b981"
                    strokeWidth={3}
                    fill="url(#revenueScenarioGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-blue-600" />
              Profit Projection
            </CardTitle>
            <CardDescription>Net profit forecast with expense adjustments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={scenarioData}>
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
                      name === "profit" ? "Net Profit" : name === "revenue" ? "Revenue" : "Expenses",
                    ]}
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e2e8f0",
                      borderRadius: "8px",
                      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                    }}
                  />
                  <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" />
                  <Line type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" />
                  <Line type="monotone" dataKey="profit" stroke="#3b82f6" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Recommendations */}
      <Card className="border-0 shadow-lg bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-purple-600" />
            AI-Powered Recommendations
          </CardTitle>
          <CardDescription>Smart insights based on your scenario analysis</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-white dark:bg-slate-800 border">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="h-4 w-4 text-yellow-500" />
                <h4 className="font-medium text-sm">Optimization Opportunity</h4>
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                Increasing marketing spend by ${marketingSpend[0].toLocaleString()} could generate an additional $
                {(
                  scenarioData[scenarioData.length - 1]?.revenue - baselineData[baselineData.length - 1]?.revenue || 0
                ).toLocaleString()}{" "}
                in revenue.
              </p>
              <Badge variant="secondary" className="text-xs">
                ROI:{" "}
                {(
                  ((scenarioData[scenarioData.length - 1]?.profit - baselineData[baselineData.length - 1]?.profit) /
                    marketingSpend[0]) *
                  100
                ).toFixed(1)}
                %
              </Badge>
            </div>

            <div className="p-4 rounded-lg bg-white dark:bg-slate-800 border">
              <div className="flex items-center gap-2 mb-2">
                <Target className="h-4 w-4 text-blue-500" />
                <h4 className="font-medium text-sm">Risk Assessment</h4>
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                Current scenario shows {growthRate[0] > 20 ? "high" : growthRate[0] > 10 ? "moderate" : "low"} risk with{" "}
                {growthRate[0]}% growth target. Consider market conditions and capacity constraints.
              </p>
              <Badge
                variant={growthRate[0] > 20 ? "destructive" : growthRate[0] > 10 ? "default" : "secondary"}
                className="text-xs"
              >
                {growthRate[0] > 20 ? "High Risk" : growthRate[0] > 10 ? "Moderate Risk" : "Low Risk"}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
