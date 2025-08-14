"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Search, Filter, Download, MoreHorizontal, AlertTriangle, CheckCircle } from "lucide-react"

const transactions = [
  {
    id: "TXN-001",
    date: "2024-06-15",
    description: "Google Ads Campaign",
    category: "Marketing",
    amount: -2500,
    status: "completed",
    flagged: false,
  },
  {
    id: "TXN-002",
    date: "2024-06-14",
    description: "Client Payment - ABC Corp",
    category: "Revenue",
    amount: 15000,
    status: "completed",
    flagged: false,
  },
  {
    id: "TXN-003",
    date: "2024-06-13",
    description: "Office Supplies",
    category: "Office",
    amount: -450,
    status: "completed",
    flagged: true,
  },
  {
    id: "TXN-004",
    date: "2024-06-12",
    description: "Software License - Figma",
    category: "Software",
    amount: -144,
    status: "pending",
    flagged: false,
  },
  {
    id: "TXN-005",
    date: "2024-06-11",
    description: "Consulting Revenue",
    category: "Revenue",
    amount: 8500,
    status: "completed",
    flagged: false,
  },
  {
    id: "TXN-006",
    date: "2024-06-10",
    description: "Travel Expenses",
    category: "Travel",
    amount: -1200,
    status: "completed",
    flagged: true,
  },
]

export function TransactionTable() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch =
      transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.category.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || transaction.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Recent Transactions</CardTitle>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-4 mt-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Category
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Filter by Category</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setSelectedCategory("all")}>All Categories</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSelectedCategory("Revenue")}>Revenue</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSelectedCategory("Marketing")}>Marketing</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSelectedCategory("Software")}>Software</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSelectedCategory("Office")}>Office</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSelectedCategory("Travel")}>Travel</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>

      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Transaction ID</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTransactions.map((transaction) => (
              <TableRow
                key={transaction.id}
                className={transaction.flagged ? "bg-orange-50 dark:bg-orange-900/10" : ""}
              >
                <TableCell className="font-medium">
                  <div className="flex items-center gap-2">
                    {transaction.flagged && <AlertTriangle className="h-4 w-4 text-orange-500" />}
                    {transaction.id}
                  </div>
                </TableCell>
                <TableCell>{transaction.date}</TableCell>
                <TableCell>{transaction.description}</TableCell>
                <TableCell>
                  <Badge variant="outline">{transaction.category}</Badge>
                </TableCell>
                <TableCell>
                  <span className={transaction.amount > 0 ? "text-green-600 font-medium" : "text-red-600 font-medium"}>
                    {transaction.amount > 0 ? "+" : ""}${Math.abs(transaction.amount).toLocaleString()}
                  </span>
                </TableCell>
                <TableCell>
                  <Badge variant={transaction.status === "completed" ? "default" : "secondary"}>
                    <CheckCircle className="h-3 w-3 mr-1" />
                    {transaction.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>View Details</DropdownMenuItem>
                      <DropdownMenuItem>Edit Transaction</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-red-600">Flag as Suspicious</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <div className="flex items-center justify-between mt-4 pt-4 border-t">
          <div className="text-sm text-muted-foreground">
            Showing {filteredTransactions.length} of {transactions.length} transactions
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled>
              Previous
            </Button>
            <Button variant="outline" size="sm">
              Next
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
