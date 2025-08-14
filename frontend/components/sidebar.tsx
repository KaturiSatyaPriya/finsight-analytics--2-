"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BarChart3,
  TrendingUp,
  PieChart,
  LineChart,
  Activity,
  AlertTriangle,
  Settings,
  Users,
  FileText,
  Target,
  Brain,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Zap,
} from "lucide-react"

const navigation = [
  { name: "Dashboard", icon: BarChart3, href: "/", badge: null },
  { name: "Revenue", icon: TrendingUp, href: "/revenue", badge: null },
  { name: "Expenses", icon: PieChart, href: "/expenses", badge: "3" },
  { name: "Forecasting", icon: LineChart, href: "/forecasting", badge: null },
  { name: "Transactions", icon: Activity, href: "/transactions", badge: null },
  { name: "Alerts", icon: AlertTriangle, href: "/alerts", badge: "7" },
  { name: "Reports", icon: FileText, href: "/reports", badge: null },
  { name: "Budget", icon: Target, href: "/budget", badge: null },
  { name: "AI Insights", icon: Brain, href: "/ai-insights", badge: "NEW" },
]

const bottomNavigation = [
  { name: "Team", icon: Users, href: "/team" },
  { name: "Settings", icon: Settings, href: "/settings" },
  { name: "Help", icon: HelpCircle, href: "/help" },
]

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()

  return (
    <div
      className={cn(
        "flex flex-col bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-700 transition-all duration-300",
        collapsed ? "w-16" : "w-64",
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-700">
        {!collapsed && (
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <Zap className="h-4 w-4 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-lg bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                FinSight
              </h2>
              <p className="text-xs text-muted-foreground">AI Analytics</p>
            </div>
          </Link>
        )}
        <Button variant="ghost" size="sm" onClick={() => setCollapsed(!collapsed)} className="h-8 w-8 p-0">
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navigation.map((item) => {
          const isActive = pathname === item.href

          return (
            <Link key={item.name} href={item.href}>
              <Button
                variant={isActive ? "default" : "ghost"}
                className={cn(
                  "w-full justify-start gap-3 h-10",
                  collapsed && "justify-center px-2",
                  isActive && "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg",
                )}
              >
                <item.icon className="h-4 w-4 flex-shrink-0" />
                {!collapsed && (
                  <>
                    <span className="flex-1 text-left">{item.name}</span>
                    {item.badge && (
                      <Badge variant={item.badge === "NEW" ? "default" : "secondary"} className="text-xs px-1.5 py-0.5">
                        {item.badge}
                      </Badge>
                    )}
                  </>
                )}
              </Button>
            </Link>
          )
        })}
      </nav>

      {/* Bottom Navigation */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-700 space-y-2">
        {bottomNavigation.map((item) => (
          <Link key={item.name} href={item.href}>
            <Button
              variant="ghost"
              className={cn("w-full justify-start gap-3 h-10", collapsed && "justify-center px-2")}
            >
              <item.icon className="h-4 w-4 flex-shrink-0" />
              {!collapsed && <span className="flex-1 text-left">{item.name}</span>}
            </Button>
          </Link>
        ))}
      </div>
    </div>
  )
}
