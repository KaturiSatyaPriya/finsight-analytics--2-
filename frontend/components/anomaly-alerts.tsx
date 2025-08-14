"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Eye, X } from "lucide-react"

const anomalies = [
  {
    id: 1,
    type: "expense_spike",
    title: "Marketing Spend Alert",
    description: "Unusual 45% increase in ad spend this week",
    amount: "$12,500",
    severity: "high",
    time: "2 hours ago",
  },
  {
    id: 2,
    type: "revenue_drop",
    title: "Revenue Dip",
    description: "Product sales down 15% from last week",
    amount: "-$8,200",
    severity: "medium",
    time: "5 hours ago",
  },
  {
    id: 3,
    type: "duplicate_payment",
    title: "Duplicate Transaction",
    description: "Potential duplicate payment to vendor",
    amount: "$3,400",
    severity: "low",
    time: "1 day ago",
  },
]

export function AnomalyAlerts() {
  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-orange-600" />
          Anomaly Alerts
        </CardTitle>
        <Badge variant="secondary" className="bg-orange-100 text-orange-700">
          3 Active
        </Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        {anomalies.map((anomaly) => (
          <div
            key={anomaly.id}
            className="flex items-start gap-3 p-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-muted/50 transition-colors"
          >
            <div
              className={`p-1.5 rounded-full ${
                anomaly.severity === "high"
                  ? "bg-red-100 text-red-600"
                  : anomaly.severity === "medium"
                    ? "bg-orange-100 text-orange-600"
                    : "bg-yellow-100 text-yellow-600"
              }`}
            >
              <AlertTriangle className="h-3 w-3" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h4 className="font-medium text-sm">{anomaly.title}</h4>
                <Badge variant={anomaly.severity === "high" ? "destructive" : "secondary"} className="text-xs">
                  {anomaly.severity}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-2">{anomaly.description}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-sm">{anomaly.amount}</span>
                  <span className="text-xs text-muted-foreground">{anomaly.time}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                    <Eye className="h-3 w-3" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}

        <Button variant="outline" className="w-full mt-4 bg-transparent">
          View All Alerts
        </Button>
      </CardContent>
    </Card>
  )
}
