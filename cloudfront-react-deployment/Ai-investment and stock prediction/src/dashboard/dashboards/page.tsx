"use client"
import { useState, useEffect } from "react"
import axios from "axios"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card"
import { Button } from "../../components/ui/button"
import { Badge } from "../../components/ui/badge"

interface Stock {
  symbol: string
  price: number
  change_percent: number
  market_cap: number
  timestamp: string
  category: string
  ai_confidence: number
}


import {
  TrendingUp,
  DollarSign,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  ExternalLink,
  Calendar,
  Brain,
  Tag,
} from "lucide-react"
import {
  AreaChart,
  Area,
  PieChart as RechartsPieChart,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Pie, // Declare the Pie variable here
} from "recharts"

// Mock data for charts


interface MarketData {
  date: string;
  value: number;       // Total market cap (billions)
  benchmark: number;   // Average percent change
}

interface DiversificationData {
  name: string;
  value: number;
  color?: string;
}

interface TopStock {
  symbol: string;
  name: string;
  price: number;
  change_percent: number;
  volume: number;
  sector: string;
}
  

interface NewsItem {
  title: string;
  summary: string;
  source: string;
  url: string;
  published_at: string;
  impact: "positive" | "negative" | "neutral";
}



export default function DashboardPage() {

  const [stock, setStock] = useState<Stock | null>(null)
  const [data, setData] = useState<MarketData[]>([]);
  const [diversificationData, setDiversificationData] = useState<DiversificationData[]>([]);
  const [topStocksData, setTopStocksData] = useState<TopStock[]>([]);
  const [newsData, setNewsData] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://44.223.6.233:8002/api/news/")
      .then((res) => {
        setNewsData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching news:", err);
        setLoading(false);
      });
  }, []);

  

useEffect(() => {
  const interval = setInterval(() => {
    window.location.reload();
  }, 300000); // 5 minutes = 300,000 milliseconds

  return () => clearInterval(interval);
}, []);



useEffect(() => {
  const token = localStorage.getItem("access_token"); // or wherever you store it

  axios
    .get("http://98.88.77.224:8000/latest/", {
      headers: {
         Authorization: `Token ${token}`, // if using DRF TokenAuthentication
      },
    })
    .then((res) => setStock(res.data))
    .catch((err) => {
      console.error("Error fetching stock:", err);
      setStock(null);
    });
}, []);

 

  useEffect(() => {
    axios.get("http://44.223.6.233:8002/api/performance/")
      .then((res) => {
        console.log("📊 Received Market Data:", res.data);
        setData(res.data)})
   
      .catch((err) => console.error("Error fetching market data:", err));
  }, []);

   useEffect(() => {
    // Fetch diversification by sector
    axios
      .get("http://44.223.6.233:8002/api/diversification/")
      .then((res) => {
        const colors = [
          "#16a34a",
          "#3b82f6",
          "#f97316",
          "#ef4444",
          "#a855f7",
          "#0ea5e9",
        ];

        const formatted = res.data.map((item: DiversificationData, index: number) => ({
          ...item,
          color: colors[index % colors.length],
        }));
        setDiversificationData(formatted);
      })
      .catch((err) => console.error("Error fetching diversification data:", err));

    // Fetch top movers today
    axios
      .get("http://44.223.6.233:8002/api/top_movers/")
      .then((res) => {
        setTopStocksData(res.data);
      })
      .catch((err) => console.error("Error fetching top movers:", err));
  }, []);


  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Welcome back, John!</h1>
          <p className="text-muted-foreground mt-1">Here's your investment overview for today</p>
        </div>
        <div className="flex items-center space-x-2 mt-4 md:mt-0">
          <Calendar className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
        </div>
      </div>

      {/* Quick Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">performing</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          {stock ? (
          <CardContent>
            <div className="text-2xl font-bold">{stock.symbol}</div>
            <div className="flex items-center text-xs text-primary">
              
                <p
    className={`flex items-center font-semibold ${
      stock.change_percent > 0 ? "text-green-600" : "text-red-600"
    }`}
  >
    {stock.change_percent > 0 ? (
      <ArrowUpRight className="w-3 h-3 mr-1" />
       
    ) : (
      <ArrowDownRight className="w-3 h-3 mr-1" />
    )} </p>
            
             <p className={` ${ stock.change_percent > 0 ? "text-green-600" : "text-red-600"
              }`}>{stock.change_percent}%</p> 
             <div className="relative left-10">${stock.price.toLocaleString()}</div> 
              
              

            </div>
          </CardContent>
              ) : (
                <CardContent>
            <div className="text-2xl font-bold">AAPL</div>
            <div className="flex items-center text-xs text-primary">
              <ArrowUpRight className="w-3 h-3 mr-1" />
              +12.5% from last month
              upadted at: 2023/20/23
            </div>
          </CardContent>
                  )}
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Date</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
   {stock ? (
            <CardContent>
            <div className="text-sm font-bold text-black">{stock.timestamp}</div>
            <div className="flex items-center text-xs text-primary">
            </div>
            </CardContent>

         ):(

          <CardContent>
            <div className="text-2xl font-bold text-primary">+$1,247</div>
            <div className="flex items-center text-xs text-primary">
              <ArrowUpRight className="w-3 h-3 mr-1" />
              +2.17% today
            </div>
          </CardContent>
             )}
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Category</CardTitle>
            <Tag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
             {stock ? (
           <CardContent>
            <div className=" font-bold ">{stock.category}</div>
            <div className="flex items-center text-xs text-primary">
              
  <p
    className={`flex items-center font-semibold ${
      stock.change_percent > 0 ? "text-green-600" : "text-red-600"
    }`}
  >
    {stock.change_percent > 0 ? (
      <ArrowUpRight className="w-3 h-3 mr-1" />
       
    ) : (
      <ArrowDownRight className="w-3 h-3 mr-1" />
    )}
</p>

              <p className={` ${ stock.change_percent > 0 ? "text-green-600" : "text-red-600"
              }`}>{stock.change_percent}%</p> 
            </div>
          </CardContent>

            ) : (

          <CardContent>
            <div className="text-2xl font-bold">NVDA</div>
            <div className="flex items-center text-xs text-primary">
              <ArrowUpRight className="w-3 h-3 mr-1" />
              +4.1% today
            </div>
          </CardContent>
          )}
        </Card>
             
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AI Confidence</CardTitle>
            <Brain className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
  {stock ? (
           <CardContent>
            <div className="text-2xl font-bold">{Number(stock.ai_confidence).toFixed(2)}%</div>
            <div className="flex items-center text-xs text-primary">
              <br />
            <p
    className={`flex items-center font-semibold ${
      stock.ai_confidence > 0 ? "text-green-600" : "text-red-600"
    }`}
  >
    {stock.ai_confidence > 0 ? (
      <ArrowUpRight className="w-3 h-3 mr-1" />
       
    ) : (
      <ArrowDownRight className="w-3 h-3 mr-1" />
    )}
     Confidence
  </p>
            </div>
          </CardContent>
  ):(
          <CardContent>
            <div className="text-2xl font-bold">87%</div>
            <div className="flex items-center text-xs text-primary">
              <ArrowUpRight className="w-3 h-3 mr-1" />
              High confidence
            </div>
          </CardContent>
  )}
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Portfolio Performance Chart */}
     <Card className="col-span-1 lg:col-span-2">
      <CardHeader>
        <CardTitle>Market Performance</CardTitle>
        <CardDescription>
          Global stock movement & trends over the last 7 days
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          {data.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="marketCapGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#16a34a" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#16a34a" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="benchmarkGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6b7280" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#6b7280" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" stroke="#6b7280" fontSize={12} />
                <YAxis
                  stroke="#6b7280"
                  fontSize={12}
                  tickFormatter={(v) => `$${v.toFixed(0)}B`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                  formatter={(value: number, name: string) =>
                    name === "value"
                      ? [`$${value.toLocaleString()}B`, "Market Cap"]
                      : [`${value}%`, "Avg Change"]
                  }
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#16a34a"
                  fill="url(#marketCapGradient)"
                  strokeWidth={2}
                  name="Total Market Cap"
                />
                <Area
                  type="monotone"
                  dataKey="benchmark"
                  stroke="#6b7280"
                  fill="url(#benchmarkGradient)"
                  strokeWidth={2}
                  name="Avg % Change"
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-gray-500 text-center mt-20">
              Fetching latest market performance...
            </p>
          )}
        </div>
      </CardContent>
    </Card>

        {/* Portfolio Diversification */}
       <Card>
        <CardHeader>
          <CardTitle>Market Diversifcation</CardTitle>
          <CardDescription>Asset allocation by sector</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPieChart>
                <Pie
                  data={diversificationData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {diversificationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => [`${value}%`, "Allocation"]}
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
              </RechartsPieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {diversificationData.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-xs text-muted-foreground">{item.name}</span>
                <span className="text-xs font-medium ml-auto">{item.value}%</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* -------- Top Movers Today -------- */}
      <Card>
        <CardHeader>
          <CardTitle>Top Movers Today</CardTitle>
          <CardDescription>
            Stocks with highest activity in your watchlist
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topStocksData.length > 0 ? (
              topStocksData.map((stock, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between border-b border-gray-100 pb-2"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                      <span className="text-xs font-bold text-primary">
                        {stock.symbol}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium">{stock.name}</p>
                      <p className="text-xs text-muted-foreground">
                        Vol: {(stock.volume / 1_000_000).toFixed(1)}M
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant={stock.change_percent >= 0 ? "default" : "destructive"}
                    className={
                      stock.change_percent >= 0
                        ? "bg-green-600 text-white"
                        : "bg-red-500 text-white"
                    }
                  >
                    {stock.change_percent >= 0 ? (
                      <ArrowUpRight className="w-3 h-3 mr-1" />
                    ) : (
                      <ArrowDownRight className="w-3 h-3 mr-1" />
                    )}
                    {Math.abs(stock.change_percent).toFixed(2)}%
                  </Badge>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">Loading top movers...</p>
            )}
          </div>
        </CardContent>
      </Card>
      </div>

      {/* Market News Section */}
      
        <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Market News & AI Insights</CardTitle>
            <CardDescription>
              Latest market updates with AI-powered analysis
            </CardDescription>
          </div>
          <Button variant="outline" size="sm">
            View All
            <ExternalLink className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        {loading ? (
          <p className="text-center text-gray-500 mt-10">
            Loading latest market news...
          </p>
        ) : newsData.length === 0 ? (
          <p className="text-center text-gray-500 mt-10">
            No news available right now.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {newsData.map((news, index) => (
              <a
                key={index}
                href={news.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Card className="border-l-4 border-l-primary/20 hover:shadow-lg transition">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <Badge
                        variant="outline"
                        className={`text-xs ${
                          news.impact === "positive"
                            ? "border-green-500 text-green-600"
                            : news.impact === "negative"
                            ? "border-red-500 text-red-600"
                            : "border-gray-400 text-gray-500"
                        }`}
                      >
                        {news.impact === "positive"
                          ? "Bullish"
                          : news.impact === "negative"
                          ? "Bearish"
                          : "Neutral"}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {new Date(news.published_at).toLocaleString("en-US", {
                          hour: "2-digit",
                          minute: "2-digit",
                          day: "numeric",
                          month: "short",
                        })}
                      </span>
                    </div>

                    <h4 className="font-medium text-sm mb-2 line-clamp-2">
                      {news.title}
                    </h4>
                    <p className="text-xs text-muted-foreground line-clamp-3">
                      {news.summary || "No summary available."}
                    </p>
                    <p className="text-[11px] text-gray-400 mt-2">
                      Source: {news.source}
                    </p>
                  </CardContent>
                </Card>
              </a>
            ))}
          </div>
        )}
      </CardContent>
    </Card>

      {/* AI Recommendations */}
      <Card className="border-primary/20 bg-gradient-to-r from-primary/5 to-transparent">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-primary rounded-lg flex items-center justify-center">
              <Activity className="w-4 h-4 text-primary-foreground" />
            </div>
            <span>AI Investment Recommendations</span>
          </CardTitle>
          <CardDescription>Personalized suggestions based on your portfolio and market analysis</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-card rounded-lg border">
              <div className="flex items-center space-x-2 mb-2">
                <TrendingUp className="w-4 h-4 text-primary" />
                <span className="font-medium text-sm">Rebalance Opportunity</span>
              </div>
              <p className="text-xs text-muted-foreground mb-3">
                Consider reducing tech exposure by 5% and increasing healthcare allocation for better diversification.
              </p>
              <Button size="sm" variant="outline" className="text-xs bg-transparent">
                View Details
              </Button>
            </div>
            <div className="p-4 bg-card rounded-lg border">
              <div className="flex items-center space-x-2 mb-2">
                <DollarSign className="w-4 h-4 text-primary" />
                <span className="font-medium text-sm">Growth Opportunity</span>
              </div>
              <p className="text-xs text-muted-foreground mb-3">
                MSFT shows strong momentum with 85% AI confidence score. Consider increasing position.
              </p>
              <Button size="sm" variant="outline" className="text-xs bg-transparent">
                Analyze Stock
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
