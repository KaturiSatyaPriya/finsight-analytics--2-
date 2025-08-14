"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Brain, TrendingUp, AlertTriangle, Target, Sparkles, ArrowRight } from "lucide-react"

interface AIInsight {
  type: "forecast" | "anomaly" | "opportunity"
  title: string
  message: string
  confidence: number
  impact: "positive" | "negative" | "warning"
}

interface AIInsightsProps {
  insights: AIInsight[]
}

export function AIInsights({ insights }: AIInsightsProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case "forecast":
        return TrendingUp
      case "anomaly":
        return AlertTriangle
      case "opportunity":
        return Target
      default:
        return Brain
    }
  }

  const getColor = (impact: string) => {
    switch (impact) {
      case "positive":
        return "text-green-600"
      case "negative":
        return "text-red-600"
      case "warning":
        return "text-orange-600"
      default:
        return "text-blue-600"
    }
  }

  const getBadgeVariant = (impact: string) => {
    switch (impact) {
      case "positive":
        return "default"
      case "negative":
        return "destructive"
      case "warning":
        return "secondary"
      default:
        return "outline"
    }
  }

  return (
    <Card className="border-0 shadow-lg bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-purple-600" />
          AI-Powered Insights
          <Sparkles className="h-4 w-4 text-purple-500" />
        </CardTitle>
        <CardDescription>Real-time financial intelligence and recommendations</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {insights.map((insight, index) => {
            const Icon = getIcon(insight.type)
            return (
              <div
                key={index}
                className="p-4 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`p-2 rounded-lg bg-slate-100 dark:bg-slate-700 ${getColor(insight.impact)}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <Badge variant={getBadgeVariant(insight.impact)} className="text-xs">
                    {insight.confidence}% confidence
                  </Badge>
                </div>

                <h4 className="font-semibold text-sm mb-2">{insight.title}</h4>
                <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{insight.message}</p>

                <Button variant="ghost" size="sm" className="w-full justify-between text-xs">
                  View Details
                  <ArrowRight className="h-3 w-3" />
                </Button>
              </div>
            )
          })}
        </div>

        <div className="mt-6 flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700">
          <div className="text-sm text-muted-foreground">Last updated: 2 minutes ago</div>
          <Button
            variant="outline"
            size="sm"
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white border-0"
          >
            <Brain className="h-4 w-4 mr-2" />
            Generate New Insights
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
