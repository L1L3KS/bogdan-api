"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Send, RefreshCw, Terminal, Loader2, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

const randomResponses = [
  { status: "ok", answer: "Нормально.", type: "success" },
  { status: "ok", answer: "Всё хорошо.", type: "success" },
  { status: "ok", answer: "Богдан в порядке.", type: "success" },
  { status: "error", message: "Сам думай.", type: "error" },
  { status: "error", message: "Отстань.", type: "error" },
  { status: "error", message: "Не сейчас, Богдан занят.", type: "error" },
  { status: "offline", message: "Богдан спит.", type: "offline" },
  { status: "offline", message: "Богдан ушёл за пивом.", type: "offline" },
  { status: "offline", message: "Богдан в отпуске. Навсегда.", type: "offline" },
  { status: "ok", answer: "42.", type: "success" },
  { status: "ok", answer: "Попробуй ещё раз.", type: "success" },
  { status: "error", message: "Не знаю. И не хочу знать.", type: "error" },
  { status: "offline", message: "Богдан переехал в лес.", type: "offline" },
  { status: "ok", answer: "Maybe. Ask again later.", type: "success" },
  { status: "error", message: "NO.", type: "error" },
]

const suggestions = [
  "Как дела?",
  "Как пройти в библиотеку?",
  "Сколько времени?",
  "Ты кто?",
  "Почему небо голубое?",
  "Смысл жизни?",
]

export default function PlaygroundPage() {
  const [query, setQuery] = useState("")
  const [response, setResponse] = useState<{
    status: string
    answer?: string
    message?: string
    type: string
  } | null>(null)
  const [loading, setLoading] = useState(false)
  const [history, setHistory] = useState<
    { query: string; response: { status: string; answer?: string; message?: string; type: string } }[]
  >([])

  const handleSubmit = async (q?: string) => {
    const text = q || query
    if (!text.trim()) return

    setLoading(true)
    setResponse(null)

    await new Promise((r) => setTimeout(r, 800 + Math.random() * 1200))

    const res = randomResponses[Math.floor(Math.random() * randomResponses.length)]
    setResponse(res)
    setHistory((prev) => [{ query: text, response: res }, ...prev])
    setQuery("")
    setLoading(false)
  }

  return (
    <div className="relative">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-accent/50 text-sm text-muted-foreground mb-4">
            <Sparkles className="h-3.5 w-3.5 text-purple-400" />
            <span>Interactive API Playground</span>
          </div>
          <h1 className="text-4xl font-bold mb-2">Playground</h1>
          <p className="text-lg text-muted-foreground">
            Ask Bogdan anything. Results may vary. Dramatically.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="max-w-2xl mx-auto mb-8"
        >
          <Card className="glass p-6">
            <div className="flex gap-3 mb-4">
              <Input
                placeholder="Ask Bogdan anything..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                className="flex-1 bg-background/50 border-border/50"
              />
              <Button
                onClick={() => handleSubmit()}
                disabled={loading || !query.trim()}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </Button>
            </div>

            <div className="flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setQuery(s)
                    handleSubmit(s)
                  }}
                  className="px-3 py-1 rounded-full text-xs text-muted-foreground bg-accent/50 hover:bg-accent border border-border/50 transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </Card>
        </motion.div>

        <AnimatePresence mode="wait">
          {response && (
            <motion.div
              key={response.answer || response.message}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-2xl mx-auto mb-8"
            >
              <Card
                className={`p-6 border ${
                  response.type === "success"
                    ? "bg-green-500/5 border-green-500/20"
                    : response.type === "error"
                      ? "bg-red-500/5 border-red-500/20"
                      : "bg-gray-500/5 border-gray-500/20"
                }`}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Badge
                    className={
                      response.type === "success"
                        ? "bg-green-500/20 text-green-400 border-green-500/30"
                        : response.type === "error"
                          ? "bg-red-500/20 text-red-400 border-red-500/30"
                          : "bg-gray-500/20 text-gray-400 border-gray-500/30"
                    }
                  >
                    {response.type === "success" ? "200 OK" : response.type === "error" ? "403 Forbidden" : "503 Offline"}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    /v1/bogdan/ask
                  </span>
                </div>
                <pre className="text-sm bg-zinc-950 p-4 rounded-lg overflow-x-auto">
                  <code className="text-zinc-100">
                    {JSON.stringify(
                      response.type === "success"
                        ? { status: "ok", answer: response.answer }
                        : { status: response.status, message: response.message },
                      null,
                      2
                    )}
                  </code>
                </pre>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-2xl mx-auto mb-8 text-center"
          >
            <div className="glass p-6 rounded-xl">
              <Loader2 className="h-8 w-8 animate-spin text-purple-400 mx-auto mb-3" />
              <p className="text-sm text-muted-foreground">
                Bogdan is thinking... (this may take a while)
              </p>
            </div>
          </motion.div>
        )}

        {history.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto"
          >
            <div className="flex items-center gap-2 mb-4">
              <Terminal className="h-4 w-4 text-muted-foreground" />
              <h2 className="text-sm font-semibold text-muted-foreground">Request History</h2>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 ml-auto text-muted-foreground hover:text-foreground"
                onClick={() => setHistory([])}
              >
                <RefreshCw className="h-3 w-3" />
              </Button>
            </div>
            <div className="space-y-2">
              {history.slice(0, 10).map((item, i) => (
                <Card key={i} className="glass p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium truncate max-w-[250px]">{item.query}</span>
                    <Badge
                      className={`text-[10px] ${
                        item.response.type === "success"
                          ? "bg-green-500/20 text-green-400"
                          : item.response.type === "error"
                            ? "bg-red-500/20 text-red-400"
                            : "bg-gray-500/20 text-gray-400"
                      }`}
                    >
                      {item.response.type}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground font-mono">
                    {item.response.answer || item.response.message}
                  </p>
                </Card>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
