"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Brain, MessageSquare, TrendingUp, AlertTriangle, Target, ArrowLeft, Send } from "lucide-react"
import Link from "next/link"

const dailyInsights = [
  {
    type: "Revenue Optimization",
    title: "Shift marketing spend to Facebook for 15% better ROI",
    description:
      "Analysis shows Facebook ads are converting 15% better than LinkedIn for your target demographic. Consider reallocating $5,000/month.",
    confidence: 87,
    impact: "High",
    action: "Reallocate Budget",
    timeframe: "This Week",
  },
  {
    type: "Cost Reduction",
    title: "Unused software licenses detected",
    description: "15 Salesforce licenses haven't been used in 60+ days. Removing them could save $18,000 annually.",
    confidence: 95,
    impact: "High",
    action: "Review Licenses",
    timeframe: "Immediate",
  },
  {
    type: "Cash Flow",
    title: "Seasonal revenue pattern identified",
    description: "Historical data shows 25% revenue increase in Q4. Prepare inventory and staffing accordingly.",
    confidence: 78,
    impact: "Medium",
    action: "Plan Ahead",
    timeframe: "Next Quarter",
  },
]

const anomalies = [
  {
    type: "Expense Spike",
    title: "Marketing spend increased 40% vs last month",
    severity: "High",
    amount: "$28,000",
    date: "2024-06-15",
    status: "Investigating",
  },
  {
    type: "Revenue Drop",
    title: "Enterprise segment revenue down 12%",
    severity: "Medium",
    amount: "$15,000",
    date: "2024-06-12",
    status: "Monitoring",
  },
  {
    type: "Duplicate Payment",
    title: "Potential duplicate payment to AWS",
    severity: "Low",
    amount: "$2,200",
    date: "2024-06-10",
    status: "Resolved",
  },
]

const predictiveTrends = [
  {
    trend: "Revenue Growth",
    prediction: "23% increase expected in Q4",
    confidence: 82,
    factors: ["Seasonal patterns", "Marketing campaigns", "Product launches"],
    timeline: "Next 3 months",
  },
  {
    trend: "Expense Optimization",
    prediction: "12% cost reduction opportunity identified",
    confidence: 75,
    factors: ["Software consolidation", "Vendor negotiations", "Process automation"],
    timeline: "Next 6 months",
  },
  {
    trend: "Cash Flow",
    prediction: "Improved liquidity by 18%",
    confidence: 88,
    factors: ["Faster collections", "Payment term optimization", "Revenue growth"],
    timeline: "Next 2 months",
  },
]

export default function AIInsightsPage() {
  const [chatMessage, setChatMessage] = useState("")
  const [chatHistory, setChatHistory] = useState([
    {
      type: "ai",
      message:
        "Hello! I'm your AI CFO assistant. I can help you analyze your financial data, provide insights, and answer questions about your business performance. What would you like to know?",
    },
  ])

  const handleSendMessage = () => {
    if (!chatMessage.trim()) return

    setChatHistory((prev) => [...prev, { type: "user", message: chatMessage }])

    // Simulate AI response
    setTimeout(() => {
      setChatHistory((prev) => [
        ...prev,
        {
          type: "ai",
          message:
            "Based on your current financial data, I can see that your revenue has grown 12.5% this quarter. Your main growth drivers are the Enterprise segment (+15%) and Product Sales (+18%). Would you like me to dive deeper into any specific area?",
        },
      ])
    }, 1000)

    setChatMessage("")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50 p-6">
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
              <h1 className="text-3xl font-bold text-gray-900">AI Financial Insights</h1>
              <p className="text-gray-600">AI-driven advice and predictions for your business</p>
            </div>
          </div>
          <Badge variant="secondary" className="bg-purple-100 text-purple-800">
            <Brain className="h-4 w-4 mr-1" />
            AI Powered
          </Badge>
        </div>

        <Tabs defaultValue="daily" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="daily">Daily Insights</TabsTrigger>
            <TabsTrigger value="anomalies">Anomaly Detection</TabsTrigger>
            <TabsTrigger value="trends">Predictive Trends</TabsTrigger>
            <TabsTrigger value="chat">AI CFO Chat</TabsTrigger>
          </TabsList>

          {/* Daily/Weekly AI Insights */}
          <TabsContent value="daily" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Active Insights</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-purple-600">12</div>
                  <div className="text-sm text-gray-600">Actionable recommendations</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Potential Savings</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">$67,000</div>
                  <div className="text-sm text-gray-600">Annual opportunity</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">AI Confidence</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-blue-600">84%</div>
                  <Progress value={84} className="mt-2" />
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              {dailyInsights.map((insight, index) => (
                <Card key={index} className="border-l-4 border-l-purple-500">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-purple-100">
                          <Brain className="h-5 w-5 text-purple-600" />
                        </div>
                        <div>
                          <Badge variant="outline" className="mb-2">
                            {insight.type}
                          </Badge>
                          <CardTitle className="text-lg">{insight.title}</CardTitle>
                        </div>
                      </div>
                      <Badge variant={insight.impact === "High" ? "default" : "secondary"}>
                        {insight.impact} Impact
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 mb-4">{insight.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="text-sm">
                          <span className="text-gray-600">Confidence: </span>
                          <span className="font-semibold">{insight.confidence}%</span>
                        </div>
                        <div className="text-sm">
                          <span className="text-gray-600">Timeline: </span>
                          <span className="font-semibold">{insight.timeframe}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          Learn More
                        </Button>
                        <Button size="sm">{insight.action}</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Anomaly Detection Feed */}
          <TabsContent value="anomalies" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-red-600" />
                  Real-time Anomaly Detection
                </CardTitle>
                <CardDescription>AI-powered detection of unusual financial patterns</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {anomalies.map((anomaly, index) => (
                    <div
                      key={index}
                      className={`p-4 rounded-lg border-l-4 ${
                        anomaly.severity === "High"
                          ? "bg-red-50 border-red-500"
                          : anomaly.severity === "Medium"
                            ? "bg-yellow-50 border-yellow-500"
                            : "bg-green-50 border-green-500"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge
                              variant={
                                anomaly.severity === "High"
                                  ? "destructive"
                                  : anomaly.severity === "Medium"
                                    ? "secondary"
                                    : "default"
                              }
                            >
                              {anomaly.severity}
                            </Badge>
                            <span className="text-sm text-gray-600">{anomaly.type}</span>
                            <Badge variant="outline">{anomaly.status}</Badge>
                          </div>
                          <h3 className="font-semibold mb-1">{anomaly.title}</h3>
                          <div className="text-sm text-gray-600">
                            Amount: {anomaly.amount} • Date: {anomaly.date}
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

          {/* Predictive Trends */}
          <TabsContent value="trends" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-blue-600" />
                  Predictive Financial Trends
                </CardTitle>
                <CardDescription>Early warnings and predictions for upcoming changes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {predictiveTrends.map((trend, index) => (
                    <Card key={index} className="border-2 border-blue-100">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">{trend.trend}</CardTitle>
                          <Target className="h-5 w-5 text-blue-600" />
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <div className="font-semibold text-blue-600 mb-1">{trend.prediction}</div>
                          <div className="text-sm text-gray-600">Timeline: {trend.timeline}</div>
                        </div>

                        <div>
                          <div className="text-sm text-gray-600 mb-2">Confidence Level</div>
                          <div className="flex items-center gap-2">
                            <Progress value={trend.confidence} className="flex-1" />
                            <span className="text-sm font-semibold">{trend.confidence}%</span>
                          </div>
                        </div>

                        <div>
                          <div className="text-sm text-gray-600 mb-2">Key Factors</div>
                          <div className="space-y-1">
                            {trend.factors.map((factor, idx) => (
                              <div key={idx} className="text-sm bg-gray-100 px-2 py-1 rounded">
                                {factor}
                              </div>
                            ))}
                          </div>
                        </div>

                        <Button size="sm" className="w-full">
                          View Details
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Conversational AI CFO */}
          <TabsContent value="chat" className="space-y-6">
            <Card className="h-[600px] flex flex-col">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-green-600" />
                  AI CFO Assistant
                </CardTitle>
                <CardDescription>Chat with your AI financial advisor for personalized insights</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <div className="flex-1 overflow-y-auto space-y-4 mb-4 p-4 bg-gray-50 rounded-lg">
                  {chatHistory.map((chat, index) => (
                    <div key={index} className={`flex ${chat.type === "user" ? "justify-end" : "justify-start"}`}>
                      <div
                        className={`max-w-[80%] p-3 rounded-lg ${
                          chat.type === "user" ? "bg-blue-600 text-white" : "bg-white border shadow-sm"
                        }`}
                      >
                        {chat.type === "ai" && (
                          <div className="flex items-center gap-2 mb-2">
                            <Brain className="h-4 w-4 text-purple-600" />
                            <span className="text-sm font-medium text-purple-600">AI CFO</span>
                          </div>
                        )}
                        <p className="text-sm">{chat.message}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2">
                  <Input
                    placeholder="Ask me about your finances, trends, or get recommendations..."
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    className="flex-1"
                  />
                  <Button onClick={handleSendMessage}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setChatMessage("What are my top revenue opportunities?")}
                  >
                    Revenue Opportunities
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => setChatMessage("How can I reduce my expenses?")}>
                    Cost Reduction
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => setChatMessage("What's my cash flow forecast?")}>
                    Cash Flow Forecast
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
