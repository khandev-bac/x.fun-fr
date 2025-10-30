import { useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import {
  Sparkles,
  Activity,
  TrendingUp,
  TrendingDown,
  Send,
} from "lucide-react"

export const Route = createFileRoute("/dashboard/chat")({
  component: RouteComponent,
})

interface Message {
  id: string
  type: "user" | "ai"
  content: string
  timestamp: Date
}

function RouteComponent() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "ai",
      content:
        "Hi! I'm your AI assistant. Ask me anything about stock prices, market changes, or analysis.",
      timestamp: new Date(),
    },
  ])

  const [input, setInput] = useState("")

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])

    // Simulated AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        content:
          "I can help you analyze stock prices, percentage changes, and market trends. I'll provide real-time insights and data visualization for your queries.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, aiMessage])
    }, 1000)

    setInput("")
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col">
      {/* Header */}
      <header className="fixed top-0 w-full bg-neutral-900/80 backdrop-blur-xl border-b border-neutral-800 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold">StockAI</h1>
                <p className="text-xs text-neutral-400">Your Market Assistant</p>
              </div>
            </div>
            <button className="px-5 py-2 bg-white text-black text-sm font-medium rounded-lg hover:bg-neutral-200 transition-colors">
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-24 pb-32 px-6 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          {/* Welcome Section */}
          {messages.length === 1 && (
            <div className="mb-12 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-6">
                <Activity className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-4xl font-bold mb-4">Ask Me About Stocks</h2>
              <p className="text-lg text-neutral-400 max-w-2xl mx-auto mb-8">
                Get instant insights on price changes, market trends, and detailed analysis powered by AI.
              </p>

              {/* Suggestion Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
                <button
                  onClick={() =>
                    setInput("What's the current price of Apple stock?")
                  }
                  className="p-4 bg-neutral-900 border border-neutral-800 rounded-xl hover:border-neutral-700 transition-colors text-left group"
                >
                  <TrendingUp className="w-5 h-5 text-green-400 mb-2 group-hover:scale-110 transition-transform" />
                  <p className="text-sm font-medium">Current Prices</p>
                  <p className="text-xs text-neutral-500 mt-1">
                    Get real-time stock prices
                  </p>
                </button>

                <button
                  onClick={() => setInput("Show me percentage changes today")}
                  className="p-4 bg-neutral-900 border border-neutral-800 rounded-xl hover:border-neutral-700 transition-colors text-left group"
                >
                  <Activity className="w-5 h-5 text-blue-400 mb-2 group-hover:scale-110 transition-transform" />
                  <p className="text-sm font-medium">Percentage Changes</p>
                  <p className="text-xs text-neutral-500 mt-1">
                    Track market movements
                  </p>
                </button>

                <button
                  onClick={() => setInput("Analyze tech stocks performance")}
                  className="p-4 bg-neutral-900 border border-neutral-800 rounded-xl hover:border-neutral-700 transition-colors text-left group"
                >
                  <TrendingDown className="w-5 h-5 text-orange-400 mb-2 group-hover:scale-110 transition-transform" />
                  <p className="text-sm font-medium">Market Analysis</p>
                  <p className="text-xs text-neutral-500 mt-1">
                    Deep dive into trends
                  </p>
                </button>
              </div>
            </div>
          )}

          {/* Message List */}
          <div className="space-y-6">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-4 ${
                  message.type === "user" ? "flex-row-reverse" : "flex-row"
                }`}
              >
                <div
                  className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${
                    message.type === "ai"
                      ? "bg-gradient-to-br from-blue-500 to-purple-600"
                      : "bg-neutral-800"
                  }`}
                >
                  {message.type === "ai" ? (
                    <Sparkles className="w-5 h-5 text-white" />
                  ) : (
                    <div className="w-5 h-5 bg-neutral-600 rounded-full" />
                  )}
                </div>

                <div
                  className={`flex-1 max-w-2xl ${
                    message.type === "user" ? "text-right" : "text-left"
                  }`}
                >
                  <div
                    className={`inline-block p-4 rounded-2xl ${
                      message.type === "user"
                        ? "bg-white text-black"
                        : "bg-neutral-900 border border-neutral-800"
                    }`}
                  >
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">
                      {message.content}
                    </p>
                  </div>
                  <p className="text-xs text-neutral-600 mt-2 px-1">
                    {message.timestamp.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Input Area */}
      <div className="fixed bottom-0 left-0 right-0 bg-neutral-950/80 backdrop-blur-xl border-t border-neutral-800">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <div className="relative">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask about stock prices, changes, or analysis..."
              className="w-full bg-neutral-900 border border-neutral-800 rounded-2xl px-6 py-4 pr-14 text-sm placeholder-neutral-500 focus:outline-none focus:border-neutral-700 resize-none transition-colors"
              rows={1}
              style={{ minHeight: "56px", maxHeight: "200px" }}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className="absolute right-3 bottom-3 w-10 h-10 bg-white text-black rounded-xl flex items-center justify-center hover:bg-neutral-200 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          <p className="text-xs text-neutral-600 text-center mt-3">
            AI can make mistakes. Verify important information.
          </p>
        </div>
      </div>
    </div>
  )
}

export default RouteComponent
