"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  CreditCard,
  Activity,
  AlertTriangle,
  Target,
  PieChart,
  BarChart3,
  LineChart,
  Download,
  Zap,
} from "lucide-react"
import { Sidebar } from "@/components/sidebar"
import { TopNavbar } from "@/components/top-navbar"
import { RevenueChart } from "@/components/revenue-chart"
import { ExpenseChart } from "@/components/expense-chart"
import { CashFlowChart } from "@/components/cash-flow-chart"
import { AIInsights } from "@/components/ai-insights"
import { AnomalyAlerts } from "@/components/anomaly-alerts"
import { BudgetProgress } from "@/components/budget-progress"
import { TransactionTable } from "@/components/transaction-table"
import { ForecastingPanel } from "@/components/forecasting-panel"

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  // Mock data for demonstration
  const kpiData = {
    revenue: { value: 124500, change: 12.5, trend: "up" },
    expenses: { value: 89200, change: -3.2, trend: "down" },
    profit: { value: 35300, change: 18.7, trend: "up" },
    cashFlow: { value: 67800, change: 8.4, trend: "up" },
  }

  const aiInsights = [
    {
      type: "forecast",
      title: "Revenue Projection",
      message: "Based on current trends, expect 15% revenue growth next quarter",
      confidence: 87,
      impact: "positive",
    },
    {
      type: "anomaly",
      title: "Expense Spike Detected",
      message: "Marketing expenses increased 45% this week - investigate ad campaigns",
      confidence: 94,
      impact: "warning",
    },
    {
      type: "opportunity",
      title: "Cost Optimization",
      message: "Switch to annual software subscriptions to save $3,200 yearly",
      confidence: 76,
      impact: "positive",
    },
  ]

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNavbar />

        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Header Section */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Financial Analytics Dashboard
              </h1>
              <p className="text-muted-foreground mt-1">AI-powered insights for smarter financial decisions</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
              <Button size="sm" className="bg-gradient-to-r from-blue-600 to-purple-600">
                <Zap className="h-4 w-4 mr-2" />
                AI Analysis
              </Button>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="relative overflow-hidden border-0 shadow-lg bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-green-700 dark:text-green-300">Total Revenue</CardTitle>
                <DollarSign className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-800 dark:text-green-200">
                  ${kpiData.revenue.value.toLocaleString()}
                </div>
                <div className="flex items-center text-xs text-green-600 dark:text-green-400">
                  <TrendingUp className="h-3 w-3 mr-1" />+{kpiData.revenue.change}% from last month
                </div>
              </CardContent>
              <div className="absolute top-0 right-0 w-20 h-20 bg-green-200/30 rounded-full -mr-10 -mt-10" />
            </Card>

            <Card className="relative overflow-hidden border-0 shadow-lg bg-gradient-to-br from-red-50 to-rose-50 dark:from-red-900/20 dark:to-rose-900/20">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-red-700 dark:text-red-300">Total Expenses</CardTitle>
                <CreditCard className="h-4 w-4 text-red-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-800 dark:text-red-200">
                  ${kpiData.expenses.value.toLocaleString()}
                </div>
                <div className="flex items-center text-xs text-red-600 dark:text-red-400">
                  <TrendingDown className="h-3 w-3 mr-1" />
                  {kpiData.expenses.change}% from last month
                </div>
              </CardContent>
              <div className="absolute top-0 right-0 w-20 h-20 bg-red-200/30 rounded-full -mr-10 -mt-10" />
            </Card>

            <Card className="relative overflow-hidden border-0 shadow-lg bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-blue-700 dark:text-blue-300">Net Profit</CardTitle>
                <Activity className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-800 dark:text-blue-200">
                  ${kpiData.profit.value.toLocaleString()}
                </div>
                <div className="flex items-center text-xs text-blue-600 dark:text-blue-400">
                  <TrendingUp className="h-3 w-3 mr-1" />+{kpiData.profit.change}% from last month
                </div>
              </CardContent>
              <div className="absolute top-0 right-0 w-20 h-20 bg-blue-200/30 rounded-full -mr-10 -mt-10" />
            </Card>

            <Card className="relative overflow-hidden border-0 shadow-lg bg-gradient-to-br from-purple-50 to-violet-50 dark:from-purple-900/20 dark:to-violet-900/20">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-purple-700 dark:text-purple-300">Cash Flow</CardTitle>
                <Target className="h-4 w-4 text-purple-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-800 dark:text-purple-200">
                  ${kpiData.cashFlow.value.toLocaleString()}
                </div>
                <div className="flex items-center text-xs text-purple-600 dark:text-purple-400">
                  <TrendingUp className="h-3 w-3 mr-1" />+{kpiData.cashFlow.change}% from last month
                </div>
              </CardContent>
              <div className="absolute top-0 right-0 w-20 h-20 bg-purple-200/30 rounded-full -mr-10 -mt-10" />
            </Card>
          </div>

          {/* AI Insights Section */}
          <AIInsights insights={aiInsights} />

          {/* Main Content Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-5 lg:w-fit">
              <TabsTrigger value="overview" className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="revenue" className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                Revenue
              </TabsTrigger>
              <TabsTrigger value="expenses" className="flex items-center gap-2">
                <PieChart className="h-4 w-4" />
                Expenses
              </TabsTrigger>
              <TabsTrigger value="forecast" className="flex items-center gap-2">
                <LineChart className="h-4 w-4" />
                Forecast
              </TabsTrigger>
              <TabsTrigger value="transactions" className="flex items-center gap-2">
                <Activity className="h-4 w-4" />
                Transactions
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <RevenueChart />
                <ExpenseChart />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <CashFlowChart />
                </div>
                <div className="space-y-6">
                  <BudgetProgress />
                  <AnomalyAlerts />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="revenue" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <RevenueChart detailed />
                </div>
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-green-600" />
                      Revenue Sources
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { source: "Product Sales", amount: 78500, percentage: 63 },
                      { source: "Subscriptions", amount: 32000, percentage: 26 },
                      { source: "Consulting", amount: 14000, percentage: 11 },
                    ].map((item, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">{item.source}</span>
                          <span className="text-muted-foreground">${item.amount.toLocaleString()}</span>
                        </div>
                        <Progress value={item.percentage} className="h-2" />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="expenses" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ExpenseChart detailed />
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-orange-600" />
                      Expense Alerts
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { category: "Marketing", alert: "Budget exceeded by 15%", severity: "high" },
                      { category: "Software", alert: "Unusual spike detected", severity: "medium" },
                      { category: "Travel", alert: "On track with budget", severity: "low" },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                        <div>
                          <div className="font-medium">{item.category}</div>
                          <div className="text-sm text-muted-foreground">{item.alert}</div>
                        </div>
                        <Badge
                          variant={
                            item.severity === "high"
                              ? "destructive"
                              : item.severity === "medium"
                                ? "default"
                                : "secondary"
                          }
                        >
                          {item.severity}
                        </Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="forecast" className="space-y-6">
              <ForecastingPanel />
            </TabsContent>

            <TabsContent value="transactions" className="space-y-6">
              <TransactionTable />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
