"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card"
import { Button } from "../../components/ui/button"
import { Input } from "../../components/ui/input"
import { Badge } from "../../components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../components/ui/dropdown-menu"
import {
  Upload,
  FileSpreadsheet,
  Search,
  Filter,
  TrendingUp,
  MoreHorizontal,
  Download,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"
import { LineChart, Line, ResponsiveContainer } from "recharts"

// Mock portfolio data
const mockPortfolioData = [
  {
    id: 1,
    symbol: "AAPL",
    name: "Apple Inc.",
    shares: 50,
    avgCost: 150.25,
    currentPrice: 175.43,
    marketValue: 8771.5,
    dayChange: 2.4,
    totalReturn: 1259.0,
    returnPercent: 16.8,
    chartData: [{ value: 150 }, { value: 155 }, { value: 148 }, { value: 162 }, { value: 170 }, { value: 175 }],
  },
  {
    id: 2,
    symbol: "MSFT",
    name: "Microsoft Corporation",
    shares: 30,
    avgCost: 280.5,
    currentPrice: 295.67,
    marketValue: 8870.1,
    dayChange: 1.8,
    totalReturn: 455.1,
    returnPercent: 5.4,
    chartData: [{ value: 280 }, { value: 285 }, { value: 290 }, { value: 288 }, { value: 292 }, { value: 296 }],
  },
  {
    id: 3,
    symbol: "GOOGL",
    name: "Alphabet Inc.",
    shares: 25,
    avgCost: 120.75,
    currentPrice: 118.9,
    marketValue: 2972.5,
    dayChange: -0.5,
    totalReturn: -46.25,
    returnPercent: -1.5,
    chartData: [{ value: 121 }, { value: 119 }, { value: 122 }, { value: 120 }, { value: 117 }, { value: 119 }],
  },
  {
    id: 4,
    symbol: "TSLA",
    name: "Tesla Inc.",
    shares: 15,
    avgCost: 220.0,
    currentPrice: 245.8,
    marketValue: 3687.0,
    dayChange: 3.2,
    totalReturn: 387.0,
    returnPercent: 11.7,
    chartData: [{ value: 220 }, { value: 235 }, { value: 228 }, { value: 240 }, { value: 238 }, { value: 246 }],
  },
  {
    id: 5,
    symbol: "NVDA",
    name: "NVIDIA Corporation",
    shares: 20,
    avgCost: 180.25,
    currentPrice: 210.15,
    marketValue: 4203.0,
    dayChange: 4.1,
    totalReturn: 598.0,
    returnPercent: 16.6,
    chartData: [{ value: 180 }, { value: 190 }, { value: 195 }, { value: 205 }, { value: 202 }, { value: 210 }],
  },
]

export default function PortfolioPage() {
  const [portfolioData] = useState(mockPortfolioData)
  const [searchTerm, setSearchTerm] = useState("")
  const [isDragOver, setIsDragOver] = useState(false)
  const [isUploading, setIsUploading] = useState(false)

  const totalValue = portfolioData.reduce((sum, stock) => sum + stock.marketValue, 0)
  const totalReturn = portfolioData.reduce((sum, stock) => sum + stock.totalReturn, 0)
  const totalReturnPercent = (totalReturn / (totalValue - totalReturn)) * 100

  const filteredData = portfolioData.filter(
    (stock) =>
      stock.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      stock.name.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    const files = Array.from(e.dataTransfer.files)
    handleFileUpload(files)
  }, [])

  const handleFileUpload = (files: File[]) => {
    const validFiles = files.filter(
      (file) =>
        file.type === "text/csv" ||
        file.type === "application/vnd.ms-excel" ||
        file.type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    )

    if (validFiles.length > 0) {
      setIsUploading(true)
      // Simulate file processing
      setTimeout(() => {
        setIsUploading(false)
        // In a real app, you would parse the CSV/Excel file here
        console.log("Files uploaded:", validFiles)
      }, 2000)
    }
  }

  const MiniChart = ({ data }: { data: { value: number }[] }) => (
    <ResponsiveContainer width={80} height={30}>
      <LineChart data={data}>
        <Line
          type="monotone"
          dataKey="value"
          stroke="hsl(var(--primary))"
          strokeWidth={1.5}
          dot={false}
          activeDot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Portfolio Management</h1>
          <p className="text-muted-foreground mt-1">Track and manage your investment holdings</p>
        </div>
        <div className="flex items-center space-x-2 mt-4 md:mt-0">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add Stock
          </Button>
        </div>
      </div>

      {/* Portfolio Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Portfolio Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalValue.toLocaleString()}</div>
            <div className="flex items-center text-xs text-muted-foreground mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              Updated just now
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Return</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${totalReturn >= 0 ? "text-primary" : "text-destructive"}`}>
              ${totalReturn.toLocaleString()}
            </div>
            <div className="flex items-center text-xs mt-1">
              {totalReturn >= 0 ? (
                <ArrowUpRight className="w-3 h-3 mr-1 text-primary" />
              ) : (
                <ArrowDownRight className="w-3 h-3 mr-1 text-destructive" />
              )}
              <span className={totalReturn >= 0 ? "text-primary" : "text-destructive"}>
                {totalReturnPercent.toFixed(2)}%
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Holdings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{portfolioData.length}</div>
            <div className="flex items-center text-xs text-muted-foreground mt-1">
              <FileSpreadsheet className="w-3 h-3 mr-1" />
              Active positions
            </div>
          </CardContent>
        </Card>
      </div>

      {/* File Upload Section */}
      <Card>
        <CardHeader>
          <CardTitle>Import Portfolio Data</CardTitle>
          <CardDescription>Upload your portfolio data from CSV or Excel files</CardDescription>
        </CardHeader>
        <CardContent>
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              isDragOver ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:border-muted-foreground/50"
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            {isUploading ? (
              <div className="space-y-4">
                <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto" />
                <p className="text-sm text-muted-foreground">Processing your portfolio data...</p>
              </div>
            ) : (
              <div className="space-y-4">
                <Upload className="w-12 h-12 text-muted-foreground mx-auto" />
                <div>
                  <p className="text-sm font-medium">Drag and drop your files here</p>
                  <p className="text-xs text-muted-foreground mt-1">Supports CSV, XLS, and XLSX files up to 10MB</p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => document.getElementById("file-upload")?.click()}
                  className="bg-transparent"
                >
                  <FileSpreadsheet className="w-4 h-4 mr-2" />
                  Choose Files
                </Button>
               <input
              id="file-upload"
              type="file"
               multiple
                accept=".csv,.xls,.xlsx"
                className="hidden"
                onChange={(e) => handleFileUpload(Array.from(e.target.files || []))}
               aria-label="Upload portfolio data files"
               title="Choose CSV or Excel files to upload"
/>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Portfolio Table */}
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-2 md:space-y-0">
            <div>
              <CardTitle>Current Holdings</CardTitle>
              <CardDescription>Your active stock positions and performance</CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search stocks..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Symbol</TableHead>
                  <TableHead>Shares</TableHead>
                  <TableHead>Avg Cost</TableHead>
                  <TableHead>Current Price</TableHead>
                  <TableHead>Market Value</TableHead>
                  <TableHead>Day Change</TableHead>
                  <TableHead>Total Return</TableHead>
                  <TableHead>Chart</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredData.map((stock) => (
                  <TableRow key={stock.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{stock.symbol}</div>
                        <div className="text-xs text-muted-foreground">{stock.name}</div>
                      </div>
                    </TableCell>
                    <TableCell>{stock.shares}</TableCell>
                    <TableCell>${stock.avgCost.toFixed(2)}</TableCell>
                    <TableCell>${stock.currentPrice.toFixed(2)}</TableCell>
                    <TableCell>${stock.marketValue.toLocaleString()}</TableCell>
                    <TableCell>
                      <Badge
                        variant={stock.dayChange >= 0 ? "default" : "destructive"}
                        className={stock.dayChange >= 0 ? "bg-primary text-primary-foreground" : ""}
                      >
                        {stock.dayChange >= 0 ? (
                          <ArrowUpRight className="w-3 h-3 mr-1" />
                        ) : (
                          <ArrowDownRight className="w-3 h-3 mr-1" />
                        )}
                        {Math.abs(stock.dayChange)}%
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className={`font-medium ${stock.totalReturn >= 0 ? "text-primary" : "text-destructive"}`}>
                          ${stock.totalReturn.toFixed(0)}
                        </div>
                        <div className={`text-xs ${stock.returnPercent >= 0 ? "text-primary" : "text-destructive"}`}>
                          {stock.returnPercent >= 0 ? "+" : ""}
                          {stock.returnPercent.toFixed(1)}%
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <MiniChart data={stock.chartData} />
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem>View Details</DropdownMenuItem>
                          <DropdownMenuItem>Edit Position</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive">Remove</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}