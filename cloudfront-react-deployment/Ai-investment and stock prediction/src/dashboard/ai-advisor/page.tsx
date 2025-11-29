"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card"
import { Button } from "../../components/ui/button"
import { Input } from "../../components/ui/input"
import { Badge } from "../../components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar"
import { Send, Mic, Bot, User, Lightbulb, BarChart3, Target } from "lucide-react"
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"

interface Message {
  id: string
  type: "user" | "ai"
  content: string
  timestamp: Date
  recommendations?: Recommendation[]
}

interface Recommendation {
  symbol: string
  name: string
  action: "buy" | "sell" | "hold"
  confidence: number
  reason: string
  targetPrice: number
  currentPrice: number
  chartData: { date: string; price: number }[]
  riskLevel: "low" | "medium" | "high"
}


const suggestedQuestions = [
  "What are the top 3 stocks for my portfolio this week?",
  "Should I rebalance my portfolio?",
  "What's the market outlook for tech stocks?",
  "How can I reduce portfolio risk?",
  "Which dividend stocks do you recommend?",
  "What's your take on the current market volatility?",
]

export default function AIAdvisorPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "ai",
      content:
        "Hello! I'm your AI Investment Advisor. I can help you with portfolio analysis, stock recommendations, market insights, and investment strategies. What would you like to know?",
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
  if (!inputValue.trim()) return

  const userMessage: Message = {
    id: Date.now().toString(),
    type: "user",
    content: inputValue,
    timestamp: new Date(),
  }

  setMessages((prev) => [...prev, userMessage])
  setInputValue("")
  setIsLoading(true)

  try {
    const token = localStorage.getItem("access_token")
    const res = await fetch("http://98.88.77.224:8000/api/chat/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ prompt: inputValue }),
    })

    const data = await res.json()

      if (res.ok && data.ai_message) {
        const aiMessage: Message = {
          id: data.ai_message.id.toString(),
          type: "ai",
          content: data.ai_message.content,
          timestamp: new Date(data.ai_message.created_at || Date.now()),
        }
        setMessages((prev) => [...prev, aiMessage])
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: "error-" + Date.now(),
            type: "ai",
            content: "Sorry, I couldn’t process your request. Please try again.",
            timestamp: new Date(),
          },
        ])
      }
    } catch (error) {
      console.error("AI Chat Error:", error)
      setMessages((prev) => [
        ...prev,
        {
          id: "error-" + Date.now(),
          type: "ai",
          content: "Network error. Check your connection or backend server.",
          timestamp: new Date(),
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }
  
useEffect(() => {
  const fetchChatHistory = async () => {
    try {
      const token = localStorage.getItem("access_token")
      if (!token) {
        console.warn("No access token found in localStorage.")
        return
      }

      const res = await fetch("http://98.88.77.224:8000/api/chat/history/", {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (!res.ok) {
        console.error("Chat history fetch failed:", res.status, await res.text())
        return
      }

      const data = await res.json()
      if (!Array.isArray(data)) {
        console.error("Invalid chat history response:", data)
        return
      }

      const formatted = data.map((msg: any) => ({
        id: msg.id.toString(),
        type: msg.role,
        content: msg.content,
        timestamp: new Date(msg.created_at),
      }))

      setMessages((prev) => [
        ...prev.filter((m) => m.id === "1"), // keep the intro message
        ...formatted,
      ])
    } catch (error) {
      console.error("Error fetching chat history:", error)
    }
  }

  fetchChatHistory()
}, [])




 
  const handleSuggestedQuestion = (question: string) => {
    setInputValue(question)
  }

  const handleVoiceInput = () => {
    setIsListening((prev) => !prev)
    setTimeout(() => setIsListening(false), 3000)
  }

  const RecommendationCard = ({ rec }: { rec: Recommendation }) => (
    <Card className="border-l-4 border-l-primary/50">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <span className="text-sm font-bold text-primary">{rec.symbol}</span>
            </div>
            <div>
              <CardTitle className="text-base">{rec.symbol}</CardTitle>
              <CardDescription className="text-xs">{rec.name}</CardDescription>
            </div>
          </div>
          <Badge
            variant={rec.action === "buy" ? "default" : rec.action === "sell" ? "destructive" : "secondary"}
            className={rec.action === "buy" ? "bg-primary text-primary-foreground" : ""}
          >
            {rec.action.toUpperCase()}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">Current Price</p>
            <p className="font-semibold">${rec.currentPrice}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Target Price</p>
            <p className="font-semibold text-primary">${rec.targetPrice}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Confidence</p>
            <p className="font-semibold">{rec.confidence}%</p>
          </div>
          <div>
            <p className="text-muted-foreground">Risk Level</p>
            <Badge variant="outline" className="text-xs">
              {rec.riskLevel}
            </Badge>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-medium">Analysis</p>
          <p className="text-sm text-muted-foreground">{rec.reason}</p>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-medium">6-Month Trend</p>
          <div className="h-20">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={rec.chartData}>
                <XAxis dataKey="date" hide />
                <YAxis hide />
                <Tooltip
                  formatter={(value: number) => [`$${value}`, "Price"]}
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Line type="monotone" dataKey="price" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="flex space-x-2">
          <Button size="sm" className="flex-1">
            <Target className="w-3 h-3 mr-1" />
            Add to Watchlist
          </Button>
          <Button size="sm" variant="outline" className="flex-1 bg-transparent">
            <BarChart3 className="w-3 h-3 mr-1" />
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">AI Investment Advisor</h1>
          <p className="text-muted-foreground mt-1">Get personalized investment insights and recommendations</p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="text-xs">
            <div className="w-2 h-2 bg-primary rounded-full mr-2" />
            AI Online
          </Badge>
        </div>
      </div>

      {/* Chat Container */}
      <div className="flex-1 flex flex-col bg-card rounded-lg border">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`flex space-x-3 max-w-4xl ${message.type === "user" ? "flex-row-reverse space-x-reverse" : ""}`}
              >
                <Avatar className="w-8 h-8">
                  {message.type === "ai" ? (
                    <div className="w-full h-full bg-primary rounded-full flex items-center justify-center">
                      <Bot className="w-4 h-4 text-primary-foreground" />
                    </div>
                  ) : (
                    <>
                      <AvatarImage src="/placeholder-user.png" />
                      <AvatarFallback>
                        <User className="w-4 h-4" />
                      </AvatarFallback>
                    </>
                  )}
                </Avatar>
                <div className={`space-y-3 ${message.type === "user" ? "items-end" : "items-start"}`}>
                  <div
                    className={`rounded-lg px-4 py-3 max-w-2xl ${
                      message.type === "user" ? "bg-primary text-primary-foreground ml-auto" : "bg-muted"
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                  </div>

                  {message.recommendations && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
                      {message.recommendations.map((rec, index) => (
                        <RecommendationCard key={index} rec={rec} />
                      ))}
                    </div>
                  )}

                  <p className="text-xs text-muted-foreground">{message.timestamp.toLocaleTimeString()}</p>
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="flex space-x-3">
                <Avatar className="w-8 h-8">
                  <div className="w-full h-full bg-primary rounded-full flex items-center justify-center">
                    <Bot className="w-4 h-4 text-primary-foreground" />
                  </div>
                </Avatar>
                <div className="bg-muted rounded-lg px-4 py-3">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                    <div
                      className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    />
                    <div
                      className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Questions */}
        {messages.length === 1 && (
          <div className="p-4 border-t">
            <p className="text-sm font-medium mb-3">Try asking:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {suggestedQuestions.map((question, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="justify-start text-left h-auto py-2 px-3 bg-transparent"
                  onClick={() => handleSuggestedQuestion(question)}
                >
                  <Lightbulb className="w-3 h-3 mr-2 flex-shrink-0" />
                  <span className="text-xs">{question}</span>
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Input Area */}
        <div className="p-4 border-t">
          <div className="flex space-x-2">
            <div className="flex-1 relative">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask me about investments, portfolio analysis, or market insights..."
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                className="pr-12"
              />
              <Button
                type="button"
                size="sm"
                variant="ghost"
                className={`absolute right-1 top-1 h-8 w-8 p-0 ${isListening ? "text-primary" : "text-muted-foreground"}`}
                onClick={handleVoiceInput}
              >
                <Mic className="w-4 h-4" />
              </Button>
            </div>
            <Button onClick={handleSendMessage} disabled={!inputValue.trim() || isLoading}>
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
