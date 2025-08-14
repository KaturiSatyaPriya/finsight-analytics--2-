"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { TrendingDown, Download, AlertTriangle, Brain, ArrowLeft, DollarSign, Calendar } from "lucide-react"
import Link from "next/link"

const expenseData = [
  { month: "Jan", marketing: 12000, payroll: 45000, utilities: 3000, software: 8000, other: 5000 },
  { month: "Feb", marketing: 15000, payroll: 45000, utilities: 2800, software: 8500, other: 4200 },
  { month: "Mar", marketing: 18000, payroll: 47000, utilities: 3200, software: 9000, other: 6800 },
  { month: "Apr", marketing: 22000, payroll: 48000, utilities: 3100, software: 9500, other: 7400 },
  { month: "May", marketing: 25000, payroll: 50000, utilities: 3400, software: 10000, other: 8600 },
  { month: "Jun", marketing: 28000, payroll: 52000, utilities: 3600, software: 10500, other: 9900 },
]

const expenseCategories = [
  { name: "Payroll", amount: 287000, budget: 300000, color: "#3b82f6" },
  { name: "Marketing", amount: 120000, budget: 100000, color: "#ef4444" },
  { name: "Software", amount: 55500, budget: 60000, color: "#10b981" },
  { name: "Utilities", amount: 19100, budget: 20000, color: "#f59e0b" },
  { name: "Other", amount: 41900, budget: 40000, color: "#8b5cf6" },
]

const vendorAnalysis = [
  { vendor: "Google Ads", amount: 45000, category: "Marketing", trend: "up", percentage: 23 },
  { vendor: "Salesforce", amount: 28000, category: "Software", trend: "stable", percentage: 14 },
  { vendor: "AWS", amount: 22000, category: "Software", trend: "up", percentage: 11 },
  { vendor: "Office Rent", amount: 18000, category: "Utilities", trend: "stable", percentage: 9 },
  { vendor: "LinkedIn Ads", amount: 15000, category: "Marketing", trend: "down", percentage: 8 },
]

const anomalies = [
  {
    type: "Expense Spike",
    description: "Marketing spend increased 40% vs last month",
    amount: 28000,
    severity: "high",
    date: "2024-06-15",
  },
  {
    type: "Duplicate Payment",
    description: "Potential duplicate payment to AWS",
    amount: 2200,
    severity: "medium",
    date: "2024-06-12",
  },
  {
    type: "Budget Overrun",
    description: "Marketing budget exceeded by 20%",
    amount: 20000,
    severity: "high",
    date: "2024-06-10",
  },
]

const COLORS = ["#3b82f6", "#ef4444", "#10b981", "#f59e0b", "#8b5cf6"]

export default function ExpensesPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("monthly")

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-red-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Expense Management</h1>
              <p className="text-gray-600">Monitor all spending and categorize effectively</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export Data
            </Button>
          </div>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="categories">By Category</TabsTrigger>
            <TabsTrigger value="vendors">Vendor Analysis</TabsTrigger>
            <TabsTrigger value="recurring">Recurring vs One-time</TabsTrigger>
            <TabsTrigger value="anomalies">Anomalies</TabsTrigger>
            <TabsTrigger value="optimization">AI Optimization</TabsTrigger>
          </TabsList>

          {/* Overview */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Total Expenses</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900">$523,500</div>
                  <div className="flex items-center text-sm text-red-600">
                    <TrendingDown className="h-4 w-4 mr-1" />
                    +8.2% vs last period
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Budget Utilization</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900">87%</div>
                  <Progress value={87} className="mt-2" />
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Top Category</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900">Payroll</div>
                  <div className="text-sm text-gray-600">55% of total expenses</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Anomalies Detected</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-red-600">3</div>
                  <div className="text-sm text-red-600">Require attention</div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Expense Trends Over Time</CardTitle>
                <CardDescription>Monthly expense breakdown by category</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <AreaChart data={expenseData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="payroll" stackId="1" stroke="#3b82f6" fill="#3b82f6" />
                    <Area type="monotone" dataKey="marketing" stackId="1" stroke="#ef4444" fill="#ef4444" />
                    <Area type="monotone" dataKey="software" stackId="1" stroke="#10b981" fill="#10b981" />
                    <Area type="monotone" dataKey="utilities" stackId="1" stroke="#f59e0b" fill="#f59e0b" />
                    <Area type="monotone" dataKey="other" stackId="1" stroke="#8b5cf6" fill="#8b5cf6" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* By Category */}
          <TabsContent value="categories" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Expense Distribution</CardTitle>
                  <CardDescription>Breakdown by category</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={expenseCategories}
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="amount"
                        label={({ name, amount }) => `${name}: $${(amount / 1000).toFixed(0)}k`}
                      >
                        {expenseCategories.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Budget vs Actual</CardTitle>
                  <CardDescription>Category-wise budget performance</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {expenseCategories.map((category) => {
                      const percentage = (category.amount / category.budget) * 100
                      const isOverBudget = percentage > 100

                      return (
                        <div key={category.name} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-medium">{category.name}</span>
                            <div className="text-right">
                              <div className={`font-bold ${isOverBudget ? "text-red-600" : "text-gray-900"}`}>
                                ${category.amount.toLocaleString()}
                              </div>
                              <div className="text-sm text-gray-600">Budget: ${category.budget.toLocaleString()}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Progress value={Math.min(percentage, 100)} className="flex-1" />
                            <Badge variant={isOverBudget ? "destructive" : "default"}>{percentage.toFixed(0)}%</Badge>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Vendor Analysis */}
          <TabsContent value="vendors" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Top Vendors by Spend</CardTitle>
                <CardDescription>Which suppliers take most of the budget</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {vendorAnalysis.map((vendor, index) => (
                    <div
                      key={vendor.vendor}
                      className="flex items-center justify-between p-4 rounded-lg border bg-white"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600">
                          {index + 1}
                        </div>
                        <div>
                          <div className="font-semibold">{vendor.vendor}</div>
                          <div className="text-sm text-gray-600">{vendor.category}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Badge
                          variant={
                            vendor.trend === "up" ? "destructive" : vendor.trend === "down" ? "default" : "secondary"
                          }
                        >
                          {vendor.trend === "up" ? "↑" : vendor.trend === "down" ? "↓" : "→"} {vendor.trend}
                        </Badge>
                        <div className="text-right">
                          <div className="font-bold">${vendor.amount.toLocaleString()}</div>
                          <div className="text-sm text-gray-600">{vendor.percentage}% of total</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Recurring vs One-time */}
          <TabsContent value="recurring" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Recurring Expenses
                  </CardTitle>
                  <CardDescription>Monthly recurring costs</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-3xl font-bold text-blue-600">$387,500</div>
                    <div className="text-sm text-gray-600">74% of total expenses</div>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Payroll</span>
                        <span className="font-semibold">$287,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Software Subscriptions</span>
                        <span className="font-semibold">$55,500</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Office Rent</span>
                        <span className="font-semibold">$18,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Utilities</span>
                        <span className="font-semibold">$19,100</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Insurance</span>
                        <span className="font-semibold">$7,900</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5" />
                    One-time Expenses
                  </CardTitle>
                  <CardDescription>Variable and project-based costs</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-3xl font-bold text-green-600">$136,000</div>
                    <div className="text-sm text-gray-600">26% of total expenses</div>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Marketing Campaigns</span>
                        <span className="font-semibold">$85,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Equipment Purchase</span>
                        <span className="font-semibold">$25,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Consulting</span>
                        <span className="font-semibold">$15,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Travel & Events</span>
                        <span className="font-semibold">$8,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Other</span>
                        <span className="font-semibold">$3,000</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Anomalies */}
          <TabsContent value="anomalies" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-red-600" />
                  AI-Detected Anomalies
                </CardTitle>
                <CardDescription>Unusual expenses that require attention</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {anomalies.map((anomaly, index) => (
                    <div
                      key={index}
                      className={`p-4 rounded-lg border-l-4 ${
                        anomaly.severity === "high" ? "bg-red-50 border-red-500" : "bg-yellow-50 border-yellow-500"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant={anomaly.severity === "high" ? "destructive" : "secondary"}>
                              {anomaly.severity.toUpperCase()}
                            </Badge>
                            <span className="font-semibold">{anomaly.type}</span>
                          </div>
                          <p className="text-gray-700 mb-2">{anomaly.description}</p>
                          <div className="text-sm text-gray-600">
                            Date: {anomaly.date} • Amount: ${anomaly.amount.toLocaleString()}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            Investigate
                          </Button>
                          <Button size="sm" variant="outline">
                            Dismiss
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* AI Optimization */}
          <TabsContent value="optimization" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-purple-600" />
                  AI Cost Optimization Suggestions
                </CardTitle>
                <CardDescription>Smart recommendations to reduce expenses</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-gray-600">Potential Savings</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-green-600">$45,000</div>
                        <div className="text-sm text-gray-600">Per year</div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-gray-600">Optimization Score</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-blue-600">72%</div>
                        <Progress value={72} className="mt-2" />
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-gray-600">Quick Wins</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-purple-600">5</div>
                        <div className="text-sm text-gray-600">Actionable items</div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">Recommendations</h3>
                    <div className="space-y-3">
                      <div className="p-4 rounded-lg bg-green-50 border border-green-200">
                        <div className="flex items-start gap-3">
                          <div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div>
                          <div className="flex-1">
                            <div className="font-medium text-green-800">Software License Optimization</div>
                            <div className="text-sm text-green-700 mb-2">
                              You have 15 unused Salesforce licenses. Removing them could save $18,000/year.
                            </div>
                            <Button size="sm" variant="outline">
                              Review Licenses
                            </Button>
                          </div>
                          <Badge variant="default">High Impact</Badge>
                        </div>
                      </div>

                      <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                        <div className="flex items-start gap-3">
                          <div className="w-2 h-2 rounded-full bg-blue-500 mt-2"></div>
                          <div className="flex-1">
                            <div className="font-medium text-blue-800">Marketing Spend Reallocation</div>
                            <div className="text-sm text-blue-700 mb-2">
                              LinkedIn Ads show 40% lower ROI than Google Ads. Consider reallocating $10,000/month.
                            </div>
                            <Button size="sm" variant="outline">
                              View Analysis
                            </Button>
                          </div>
                          <Badge variant="secondary">Medium Impact</Badge>
                        </div>
                      </div>

                      <div className="p-4 rounded-lg bg-yellow-50 border border-yellow-200">
                        <div className="flex items-start gap-3">
                          <div className="w-2 h-2 rounded-full bg-yellow-500 mt-2"></div>
                          <div className="flex-1">
                            <div className="font-medium text-yellow-800">Vendor Negotiation Opportunity</div>
                            <div className="text-sm text-yellow-700 mb-2">
                              AWS contract renewal coming up. Similar companies get 15-20% discounts for annual
                              commitments.
                            </div>
                            <Button size="sm" variant="outline">
                              Schedule Review
                            </Button>
                          </div>
                          <Badge variant="secondary">Medium Impact</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
