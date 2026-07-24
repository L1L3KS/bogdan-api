"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Copy, Check, ChevronRight, Cpu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"

function CodeBlock({ code, language }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="relative group my-4">
      <div className="flex items-center justify-between px-4 py-2 rounded-t-lg bg-zinc-900 border-b border-zinc-800">
        <span className="text-xs text-zinc-400">{language || "code"}</span>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-zinc-400 hover:text-white"
          onClick={handleCopy}
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
        </Button>
      </div>
      <pre className="p-4 rounded-b-lg bg-zinc-950 overflow-x-auto text-sm">
        <code className="text-zinc-100 font-mono text-sm leading-relaxed">{code}</code>
      </pre>
    </div>
  )
}

const sidebarSections = [
  { id: "status", label: "GET /v1/bogdan/status" },
  { id: "ask", label: "POST /v1/bogdan/ask" },
  { id: "motivation", label: "DELETE /v1/bogdan/motivation" },
  { id: "confuse", label: "POST /v1/bogdan/confuse" },
]

export default function ReferencePage() {
  const [activeSection, setActiveSection] = useState("status")

  return (
    <div className="relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="flex gap-8">
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-24 space-y-1">
              <h3 className="text-sm font-semibold text-foreground mb-3 px-3">Endpoints</h3>
              {sidebarSections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={() => setActiveSection(section.id)}
                  className={`block px-3 py-1.5 text-sm rounded-md transition-colors ${
                    activeSection === section.id
                      ? "text-foreground bg-accent"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                  }`}
                >
                  {section.label}
                </a>
              ))}
            </div>
          </aside>

          <div className="flex-1 min-w-0 max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-accent/50 text-sm text-muted-foreground mb-4">
                <Cpu className="h-3.5 w-3.5 text-purple-400" />
                <span>API Reference</span>
              </div>
              <h1 className="text-4xl font-bold mb-2">API Reference</h1>
              <p className="text-lg text-muted-foreground">
                Complete documentation for all Bogdan API endpoints.
              </p>
            </motion.div>

            <Separator className="mb-12" />

            <motion.section
              id="status"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-16 scroll-mt-24"
            >
              <div className="flex items-center gap-3 mb-4">
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-xs">GET</Badge>
                <h2 className="text-2xl font-bold font-mono text-foreground">/v1/bogdan/status</h2>
              </div>
              <p className="text-muted-foreground mb-6">
                Check if Bogdan is awake, asleep, or somewhere in between.
              </p>

              <h3 className="text-lg font-semibold mb-2">Response</h3>
              <Tabs defaultValue="success">
                <TabsList>
                  <TabsTrigger value="success">200 - Online</TabsTrigger>
                  <TabsTrigger value="maintenance">200 - Maintenance</TabsTrigger>
                  <TabsTrigger value="offline">503 - Offline</TabsTrigger>
                </TabsList>
                <TabsContent value="success">
                  <CodeBlock
                    code={JSON.stringify({
                      status: "online",
                      message: "Богдан проснулся.",
                      uptime: "42 minutes",
                    }, null, 2)}
                    language="json"
                  />
                </TabsContent>
                <TabsContent value="maintenance">
                  <CodeBlock
                    code={JSON.stringify({
                      status: "maintenance",
                      message: "Богдан чинит баги.",
                      uptime: "5 minutes",
                    }, null, 2)}
                    language="json"
                  />
                </TabsContent>
                <TabsContent value="offline">
                  <CodeBlock
                    code={JSON.stringify({
                      status: "offline",
                      message: "Богдан спит.",
                      uptime: "0%",
                    }, null, 2)}
                    language="json"
                  />
                </TabsContent>
              </Tabs>

              <h3 className="text-lg font-semibold mt-6 mb-3">Example</h3>
              <CodeBlock
                code={`const status = await fetch("https://api.bogdan.dev/v1/bogdan/status");
const data = await status.json();
console.log(data);`}
                language="javascript"
              />
            </motion.section>

            <Separator className="mb-12" />

            <motion.section
              id="ask"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-16 scroll-mt-24"
            >
              <div className="flex items-center gap-3 mb-4">
                <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 text-xs">POST</Badge>
                <h2 className="text-2xl font-bold font-mono">/v1/bogdan/ask</h2>
              </div>
              <p className="text-muted-foreground mb-6">
                Ask Bogdan a question. Get an answer. Maybe.
              </p>

              <h3 className="text-lg font-semibold mb-2">Request Body</h3>
              <div className="overflow-x-auto mb-6">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-semibold">Parameter</th>
                      <th className="text-left py-3 px-4 font-semibold">Type</th>
                      <th className="text-left py-3 px-4 font-semibold">Required</th>
                      <th className="text-left py-3 px-4 font-semibold">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-border/50">
                      <td className="py-3 px-4 font-mono text-purple-400">query</td>
                      <td className="py-3 px-4">string</td>
                      <td className="py-3 px-4">Yes</td>
                      <td className="py-3 px-4 text-muted-foreground">
                        Your question for Bogdan
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <CodeBlock
                code={JSON.stringify({ query: "How are you?" }, null, 2)}
                language="json"
              />

              <h3 className="text-lg font-semibold mt-6 mb-2">Response</h3>
              <Tabs defaultValue="ok">
                <TabsList>
                  <TabsTrigger value="ok">200 - OK</TabsTrigger>
                  <TabsTrigger value="error">403 - Error</TabsTrigger>
                  <TabsTrigger value="offline">503 - Offline</TabsTrigger>
                </TabsList>
                <TabsContent value="ok">
                  <CodeBlock
                    code={JSON.stringify({ status: "ok", answer: "Нормально." }, null, 2)}
                    language="json"
                  />
                </TabsContent>
                <TabsContent value="error">
                  <CodeBlock
                    code={JSON.stringify({ status: "error", message: "Сам думай." }, null, 2)}
                    language="json"
                  />
                </TabsContent>
                <TabsContent value="offline">
                  <CodeBlock
                    code={JSON.stringify({ status: "offline", message: "Богдан спит." }, null, 2)}
                    language="json"
                  />
                </TabsContent>
              </Tabs>

              <h3 className="text-lg font-semibold mt-6 mb-3">Example</h3>
              <CodeBlock
                code={`const response = await fetch("https://api.bogdan.dev/v1/bogdan/ask", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ query: "How are you?" }),
});
const data = await response.json();
console.log(data);`}
                language="javascript"
              />
            </motion.section>

            <Separator className="mb-12" />

            <motion.section
              id="motivation"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-16 scroll-mt-24"
            >
              <div className="flex items-center gap-3 mb-4">
                <Badge className="bg-red-500/20 text-red-400 border-red-500/30 text-xs">DELETE</Badge>
                <h2 className="text-2xl font-bold font-mono">/v1/bogdan/motivation</h2>
              </div>
              <p className="text-muted-foreground mb-6">
                Delete your motivation. Warning: this action cannot be undone.
              </p>

              <h3 className="text-lg font-semibold mb-2">Response</h3>
              <CodeBlock
                code={JSON.stringify({
                  status: "ok",
                  message: "Мотивация удалена. Поработай уже.",
                  motivation: -100,
                }, null, 2)}
                language="json"
              />

              <h3 className="text-lg font-semibold mt-6 mb-3">Example</h3>
              <CodeBlock
                code={`const response = await fetch("https://api.bogdan.dev/v1/bogdan/motivation", {
  method: "DELETE",
});
const data = await response.json();
console.log(data);`}
                language="javascript"
              />

              <div className="mt-6 p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                <p className="text-sm text-red-400 font-medium">⚠️ Irreversible Action</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Deleting your motivation is permanent. Bogdan will not help you get it back.
                </p>
              </div>
            </motion.section>

            <Separator className="mb-12" />

            <motion.section
              id="confuse"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-16 scroll-mt-24"
            >
              <div className="flex items-center gap-3 mb-4">
                <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30 text-xs">POST</Badge>
                <h2 className="text-2xl font-bold font-mono">/v1/bogdan/confuse</h2>
              </div>
              <p className="text-muted-foreground mb-6">
                Confuse Bogdan with a paradoxical question. Premium feature.
              </p>

              <h3 className="text-lg font-semibold mb-2">Request Body</h3>
              <CodeBlock
                code={JSON.stringify({ query: "What happens if an unstoppable force meets an immovable object?" }, null, 2)}
                language="json"
              />

              <h3 className="text-lg font-semibold mt-6 mb-2">Response</h3>
              <CodeBlock
                code={JSON.stringify({
                  status: "confused",
                  message: "Богдан не знает. Богдан идёт спать.",
                  error: "stack_overflow",
                }, null, 2)}
                language="json"
              />
            </motion.section>
          </div>
        </div>
      </div>
    </div>
  )
}
