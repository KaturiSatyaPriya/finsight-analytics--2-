"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Target, TrendingUp, TrendingDown } from "lucide-react"

const budgetData = [
  {
    category: "Marketing",
    spent: 28500,
    budget: 25000,
    percentage: 114,
    status: "over",
  },
  {
    category: "Software",
    spent: 15800,
    budget: 18000,
    percentage: 88,
    status: "on-track",
  },
  {
    category: "Travel",
    spent: 7300,
    budget: 12000,
    percentage: 61,
    status: "under",
  },
  {
    category: "Office",
    spent: 12400,
    budget: 15000,
    percentage: 83,
    status: "on-track",
  },
]

export function BudgetProgress() {
  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <Target className="h-5 w-5 text-blue-600" />
          Budget Progress
        </CardTitle>
        <Badge variant="secondary" className="bg-blue-100 text-blue-700">
          June 2024
        </Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        {budgetData.map((item, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-medium text-sm">{item.category}</span>
                {item.status === "over" && <TrendingUp className="h-3 w-3 text-red-500" />}
                {item.status === "under" && <TrendingDown className="h-3 w-3 text-green-500" />}
              </div>
              <div className="text-right">
                <div className="text-sm font-medium">
                  ${item.spent.toLocaleString()} / ${item.budget.toLocaleString()}
                </div>
                <div
                  className={`text-xs ${
                    item.status === "over"
                      ? "text-red-600"
                      : item.status === "under"
                        ? "text-green-600"
                        : "text-blue-600"
                  }`}
                >
                  {item.percentage}%
                </div>
              </div>
            </div>
            <Progress
              value={Math.min(item.percentage, 100)}
              className={`h-2 ${
                item.status === "over"
                  ? "[&>div]:bg-red-500"
                  : item.status === "under"
                    ? "[&>div]:bg-green-500"
                    : "[&>div]:bg-blue-500"
              }`}
            />
            {item.status === "over" && (
              <div className="text-xs text-red-600 bg-red-50 dark:bg-red-900/20 p-2 rounded">
                Over budget by ${(item.spent - item.budget).toLocaleString()}
              </div>
            )}
          </div>
        ))}

        <div className="pt-4 border-t">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Total Budget Utilization</span>
            <span className="font-medium">89.2%</span>
          </div>
          <Progress value={89.2} className="mt-2 h-2" />
        </div>
      </CardContent>
    </Card>
  )
}
