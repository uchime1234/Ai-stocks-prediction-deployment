"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card"
import { Button } from "../../components/ui/button"
import { Input } from "../../components/ui/input"
import { Badge } from "../../components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs"
import { Search, ArrowUpRight, ArrowDownRight, Star } from "lucide-react"
import {
  AreaChart,
  Area,
  ScatterChart,
  Scatter,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts"

// Mock data for market analysis
const stockSearchResults = [
  { symbol: "AAPL", name: "Apple Inc.", price: 175.43, change: 2.4, volume: 45000000 },
  { symbol: "MSFT", name: "Microsoft Corporation", price: 295.67, change: 1.8, volume: 32000000 },
  { symbol: "GOOGL", name: "Alphabet Inc.", price: 118.9, change: -0.5, volume: 28000000 },
  { symbol: "TSLA", name: "Tesla Inc.", price: 245.8, change: 3.2, volume: 85000000 },
  { symbol: "NVDA", name: "NVIDIA Corporation", price: 210.15, change: 4.1, volume: 55000000 },
]

const selectedStockData = {
  symbol: "AAPL",
  name: "Apple Inc.",
  price: 175.43,
  change: 2.4,
  changeAmount: 4.12,
  volume: 45000000,
  marketCap: "2.8T",
  peRatio: 28.5,
  dividend: 0.96,
  volatility: 0.24,
  beta: 1.2,
  chartData: [
    { date: "9:30", price: 171.2, volume: 2500000 },
    { date: "10:00", price: 172.8, volume: 3200000 },
    { date: "10:30", price: 174.1, volume: 2800000 },
    { date: "11:00", price: 173.5, volume: 2100000 },
    { date: "11:30", price: 175.2, volume: 3500000 },
    { date: "12:00", price: 175.4, volume: 1800000 },
  ],
  technicalIndicators: [
    { name: "RSI", value: 65, signal: "neutral" },
    { name: "MACD", value: 1.2, signal: "bullish" },
    { name: "Moving Avg (50)", value: 168.5, signal: "bullish" },
    { name: "Moving Avg (200)", value: 155.2, signal: "bullish" },
  ],
}

const sectorData = [
  { name: "Technology", performance: 12.5, color: "hsl(var(--chart-1))" },
  { name: "Healthcare", performance: 8.2, color: "hsl(var(--chart-2))" },
  { name: "Finance", performance: -2.1, color: "hsl(var(--chart-3))" },
  { name: "Energy", performance: 15.8, color: "hsl(var(--chart-4))" },
  { name: "Consumer", performance: 5.4, color: "hsl(var(--chart-5))" },
]

const correlationData = [
  { stock: "AAPL", x: 175, y: 12.5, correlation: 0.85 },
  { stock: "MSFT", x: 295, y: 11.2, correlation: 0.78 },
  { stock: "GOOGL", x: 119, y: -2.1, correlation: 0.65 },
  { stock: "TSLA", x: 246, y: 25.8, correlation: 0.45 },
  { stock: "NVDA", x: 210, y: 35.2, correlation: 0.72 },
]

export default function MarketAnalysisPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStock, setSelectedStock] = useState("AAPL")
  const [watchlist, setWatchlist] = useState(["AAPL", "MSFT"])

  const filteredStocks = stockSearchResults.filter(
    (stock) =>
      stock.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      stock.name.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const addToWatchlist = (symbol: string) => {
    if (!watchlist.includes(symbol)) {
      setWatchlist([...watchlist, symbol])
    }
  }

  console.log(selectedStock)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Market Analysis</h1>
          <p className="text-muted-foreground mt-1">Research stocks and analyze market trends</p>
        </div>
        <div className="flex items-center space-x-2 mt-4 md:mt-0">
          <Badge variant="outline" className="text-xs">
            <div className="w-2 h-2 bg-primary rounded-full mr-2" />
            Live Data
          </Badge>
        </div>
      </div>

      {/* Search Bar */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              placeholder="Search stocks by symbol or company name..."
              value={searchTerm}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
              className="pl-12 h-12 text-base"
            />
          </div>
          {searchTerm && (
            <div className="mt-4 space-y-2 max-h-60 overflow-y-auto">
              {filteredStocks.map((stock) => (
                <div
                  key={stock.symbol}
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                  onClick={() => {
                    setSelectedStock(stock.symbol)
                    setSearchTerm("")
                  }}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <span className="text-sm font-bold text-primary">{stock.symbol}</span>
                    </div>
                    <div>
                      <p className="font-medium">{stock.symbol}</p>
                      <p className="text-sm text-muted-foreground">{stock.name}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">${stock.price}</p>
                    <div className="flex items-center text-sm">
                      {stock.change >= 0 ? (
                        <ArrowUpRight className="w-3 h-3 mr-1 text-primary" />
                      ) : (
                        <ArrowDownRight className="w-3 h-3 mr-1 text-destructive" />
                      )}
                      <span className={stock.change >= 0 ? "text-primary" : "text-destructive"}>
                        {Math.abs(stock.change)}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Stock Details */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <span className="font-bold text-primary">{selectedStockData.symbol}</span>
                  </div>
                  <div>
                    <CardTitle>{selectedStockData.name}</CardTitle>
                    <CardDescription>{selectedStockData.symbol}</CardDescription>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => addToWatchlist(selectedStockData.symbol)}
                  className="bg-transparent"
                >
                  <Star className="w-4 h-4 mr-2" />
                  Watchlist
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div>
                  <p className="text-sm text-muted-foreground">Price</p>
                  <p className="text-2xl font-bold">${selectedStockData.price}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Change</p>
                  <div className="flex items-center">
                    <span className="text-2xl font-bold text-primary">+{selectedStockData.changeAmount}</span>
                    <Badge className="ml-2 bg-primary text-primary-foreground">+{selectedStockData.change}%</Badge>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Volume</p>
                  <p className="text-2xl font-bold">{(selectedStockData.volume / 1000000).toFixed(1)}M</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Market Cap</p>
                  <p className="text-2xl font-bold">{selectedStockData.marketCap}</p>
                </div>
              </div>

              <Tabs defaultValue="chart" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="chart">Price Chart</TabsTrigger>
                  <TabsTrigger value="technical">Technical</TabsTrigger>
                  <TabsTrigger value="fundamentals">Fundamentals</TabsTrigger>
                </TabsList>

                <TabsContent value="chart" className="space-y-4">
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={selectedStockData.chartData}>
                        <defs>
                          <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                        <YAxis
                          stroke="hsl(var(--muted-foreground))"
                          fontSize={12}
                          tickFormatter={(value) => `$${value}`}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="price"
                          stroke="hsl(var(--primary))"
                          fillOpacity={1}
                          fill="url(#priceGradient)"
                          strokeWidth={2}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </TabsContent>

                <TabsContent value="technical" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedStockData.technicalIndicators.map((indicator, index) => (
                      <div key={index} className="p-4 border rounded-lg">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">{indicator.name}</span>
                          <Badge
                            variant={
                              indicator.signal === "bullish"
                                ? "default"
                                : indicator.signal === "bearish"
                                  ? "destructive"
                                  : "secondary"
                            }
                            className={indicator.signal === "bullish" ? "bg-primary text-primary-foreground" : ""}
                          >
                            {indicator.signal}
                          </Badge>
                        </div>
                        <p className="text-2xl font-bold mt-2">{indicator.value}</p>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="fundamentals" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 border rounded-lg">
                      <p className="text-sm text-muted-foreground">P/E Ratio</p>
                      <p className="text-2xl font-bold">{selectedStockData.peRatio}</p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <p className="text-sm text-muted-foreground">Dividend Yield</p>
                      <p className="text-2xl font-bold">{selectedStockData.dividend}%</p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <p className="text-sm text-muted-foreground">Beta</p>
                      <p className="text-2xl font-bold">{selectedStockData.beta}</p>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Market Overview Sidebar */}
        <div className="space-y-6">
          {/* Watchlist */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Watchlist</CardTitle>
              <CardDescription>Your tracked stocks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {watchlist.map((symbol) => {
                  const stock = stockSearchResults.find((s) => s.symbol === symbol)
                  return (
                    <div key={symbol} className="flex items-center justify-between p-2 border rounded">
                      <div>
                        <p className="font-medium">{symbol}</p>
                        <p className="text-sm text-muted-foreground">${stock?.price}</p>
                      </div>
                      <Badge
                        variant={stock && stock.change >= 0 ? "default" : "destructive"}
                        className={stock && stock.change >= 0 ? "bg-primary text-primary-foreground" : ""}
                      >
                        {stock?.change}%
                      </Badge>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Sector Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Sector Performance</CardTitle>
              <CardDescription>Today's sector leaders</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {sectorData.map((sector, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm">{sector.name}</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: sector.color }} />
                      <span
                        className={`text-sm font-medium ${sector.performance >= 0 ? "text-primary" : "text-destructive"}`}
                      >
                        {sector.performance >= 0 ? "+" : ""}
                        {sector.performance}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Stock Correlation Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>Stock Correlation Analysis</CardTitle>
          <CardDescription>Relationship between price and performance across major stocks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart data={correlationData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="x"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickFormatter={(value) => `$${value}`}
                />
                <YAxis
                  dataKey="y"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickFormatter={(value) => `${value}%`}
                />
                <Tooltip
   formatter={(value: number, name: string) => [
    name === "x" ? `$${value}` : `${value}%`,
    name === "x" ? "Price" : "Performance",
  ]}
  labelFormatter={(_label: string, payload: readonly any[]) => payload?.[0]?.payload?.stock || ""}
  contentStyle={{
    backgroundColor: "hsl(var(--card))",
    border: "1px solid hsl(var(--border))",
    borderRadius: "8px",
  }}
/>
                <Scatter dataKey="y" fill="hsl(var(--primary))" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}