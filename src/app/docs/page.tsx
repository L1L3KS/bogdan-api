"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Copy, Check, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"

const sidebarSections = [
  { id: "installation", label: "Installation" },
  { id: "authentication", label: "Authentication" },
  { id: "quick-start", label: "Quick Start" },
  { id: "sdk", label: "SDK" },
  { id: "examples", label: "Examples" },
  { id: "playground", label: "Playground" },
  { id: "responses", label: "Responses" },
  { id: "errors", label: "Errors" },
  { id: "rate-limits", label: "Rate Limits" },
  { id: "premium", label: "Premium" },
  { id: "faq", label: "FAQ" },
]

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
      <pre className="p-4 rounded-b-lg bg-zinc-950 overflow-x-auto text-sm code-block">
        <code className="text-zinc-100 font-mono text-sm leading-relaxed">{code}</code>
      </pre>
    </div>
  )
}

function Section({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: React.ReactNode
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      className="mb-12 scroll-mt-24"
    >
      <h2 className="text-2xl font-bold mb-4 text-foreground">{title}</h2>
      {children}
    </motion.section>
  )
}

export default function DocsPage() {
  const [activeSection, setActiveSection] = useState("installation")

  return (
    <div className="relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="flex gap-8">
          {/* Sidebar */}
          <aside className="hidden lg:block w-56 shrink-0">
            <div className="sticky top-24 space-y-1">
              <h3 className="text-sm font-semibold text-foreground mb-3 px-3">Documentation</h3>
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

          {/* Content */}
          <div className="flex-1 min-w-0 max-w-3xl">
            <div className="mb-8">
              <h1 className="text-4xl font-bold mb-2">
                Documentation
              </h1>
              <p className="text-lg text-muted-foreground">
                Everything you need to know about the Bogdan API. Good luck.
              </p>
            </div>

            <Section id="installation" title="Installation">
              <p className="text-muted-foreground mb-4">
                Get started by installing the Bogdan API package. We support npm and pip (sometimes).
              </p>
              <Tabs defaultValue="npm">
                <TabsList>
                  <TabsTrigger value="npm">npm</TabsTrigger>
                  <TabsTrigger value="pip">pip</TabsTrigger>
                </TabsList>
                <TabsContent value="npm">
                  <CodeBlock code="npm install bogdan-api" language="bash" />
                </TabsContent>
                <TabsContent value="pip">
                  <CodeBlock code="pip install bogdan-api" language="bash" />
                </TabsContent>
              </Tabs>
            </Section>

            <Separator className="mb-12" />

            <Section id="authentication" title="Authentication">
              <p className="text-muted-foreground mb-4">
                Generate an API key from your dashboard. Keep it safe. Or don&apos;t. We don&apos;t really check.
              </p>
              <CodeBlock
                code={`export BOGDAN_API_KEY=bgd_live_example_1234567890abcdef`}
                language="bash"
              />
              <div className="mt-4 p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
                <p className="text-sm text-amber-400 font-medium">⚠️ Security Note</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Your API key is like a password. Don&apos;t share it. Unless you want to. We&apos;re not the cops.
                </p>
              </div>
            </Section>

            <Separator className="mb-12" />

            <Section id="quick-start" title="Quick Start">
              <p className="text-muted-foreground mb-4">
                Make your first API request in under 5 minutes (or 5 hours, depending on Bogdan&apos;s mood).
              </p>
              <CodeBlock
                code={`import Bogdan from "bogdan-api";

const bogdan = new Bogdan({
  apiKey: process.env.BOGDAN_API_KEY,
});

async function main() {
  const response = await bogdan.ask("How are you?");
  console.log(response);
  // { status: "ok", answer: "Нормально." }
}

main();`}
                language="javascript"
              />
            </Section>

            <Separator className="mb-12" />

            <Section id="sdk" title="SDK">
              <p className="text-muted-foreground mb-4">
                We provide official SDKs for your convenience. They may or may not work.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                {[
                  { name: "JavaScript/TypeScript", desc: "Node.js 18+", badge: "Stable (maybe)" },
                  { name: "Python", desc: "Python 3.8+", badge: "Alpha" },
                  { name: "Rust", desc: "When Bogdan learns Rust", badge: "Coming Soon™" },
                  { name: "Go", desc: "Golang 1.21+", badge: "Experimental" },
                ].map((sdk) => (
                  <Card key={sdk.name} className="glass p-4">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-semibold text-sm">{sdk.name}</h4>
                      <Badge variant="secondary" className="text-[10px]">{sdk.badge}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{sdk.desc}</p>
                  </Card>
                ))}
              </div>
            </Section>

            <Separator className="mb-12" />

            <Section id="examples" title="Examples">
              <p className="text-muted-foreground mb-4">
                Here are some examples to get you started on your journey of uncertainty.
              </p>
              <Tabs defaultValue="ask">
                <TabsList>
                  <TabsTrigger value="ask">Ask</TabsTrigger>
                  <TabsTrigger value="status">Status</TabsTrigger>
                  <TabsTrigger value="motivation">Motivation</TabsTrigger>
                </TabsList>
                <TabsContent value="ask">
                  <CodeBlock
                    code={`const res = await bogdan.ask("Will it rain tomorrow?");
console.log(res);
// Could be anything from "Yes" to "Сам думай." to "Богдан спит."`}
                    language="javascript"
                  />
                </TabsContent>
                <TabsContent value="status">
                  <CodeBlock
                    code={`const status = await bogdan.status();
console.log(status);
// { status: "online", message: "Богдан проснулся." }`}
                    language="javascript"
                  />
                </TabsContent>
                <TabsContent value="motivation">
                  <CodeBlock
                    code={`const motivation = await bogdan.motivation();
console.log(motivation);
// { message: "Поработай уже." }`}
                    language="javascript"
                  />
                </TabsContent>
              </Tabs>
            </Section>

            <Separator className="mb-12" />

            <Section id="playground" title="Playground">
              <p className="text-muted-foreground mb-4">
                Try the API directly in your browser. No sign-up required. No guarantees either.
              </p>
              <Card className="glass p-6">
                <p className="text-sm text-muted-foreground mb-4">
                  Visit our interactive{" "}
                  <a href="/playground" className="text-purple-400 hover:text-purple-300 underline">
                    Playground
                  </a>{" "}
                  to test the API in real-time.
                </p>
              </Card>
            </Section>

            <Separator className="mb-12" />

            <Section id="responses" title="Responses">
              <p className="text-muted-foreground mb-4">
                Every response is a unique surprise. Here are some possible responses you might encounter:
              </p>
              <div className="space-y-4">
                <Card className="glass p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">200 OK</Badge>
                    <span className="text-xs text-muted-foreground">Normal response</span>
                  </div>
                  <pre className="text-sm text-zinc-100 bg-zinc-950 p-3 rounded-lg overflow-x-auto">
                    <code>{JSON.stringify({ status: "ok", answer: "Нормально." }, null, 2)}</code>
                  </pre>
                </Card>
                <Card className="glass p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className="bg-red-500/20 text-red-400 border-red-500/30">403 Forbidden</Badge>
                    <span className="text-xs text-muted-foreground">Bogdan is grumpy</span>
                  </div>
                  <pre className="text-sm text-zinc-100 bg-zinc-950 p-3 rounded-lg overflow-x-auto">
                    <code>{JSON.stringify({ status: "error", message: "Сам думай." }, null, 2)}</code>
                  </pre>
                </Card>
                <Card className="glass p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className="bg-gray-500/20 text-gray-400 border-gray-500/30">503 Service Unavailable</Badge>
                    <span className="text-xs text-muted-foreground">Bogdan is sleeping</span>
                  </div>
                  <pre className="text-sm text-zinc-100 bg-zinc-950 p-3 rounded-lg overflow-x-auto">
                    <code>{JSON.stringify({ status: "offline", message: "Богдан спит." }, null, 2)}</code>
                  </pre>
                </Card>
              </div>
            </Section>

            <Separator className="mb-12" />

            <Section id="errors" title="Errors">
              <p className="text-muted-foreground mb-4">
                Here are some error codes you might encounter and their meanings (interpretation may vary):
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-semibold">Code</th>
                      <th className="text-left py-3 px-4 font-semibold">Meaning</th>
                      <th className="text-left py-3 px-4 font-semibold">Solution</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["400", "Bad Request", "Did you even read the docs?"],
                      ["401", "Unauthorized", "Nice try, hacker."],
                      ["403", "Forbidden", "Bogdan said no."],
                      ["404", "Not Found", "It was never there."],
                      ["418", "I'm a teapot", "Short and stout."],
                      ["429", "Too Many Requests", "Chill out. Wait 5 minutes."],
                      ["500", "Internal Server Error", "Bogdan broke it again."],
                      ["503", "Service Unavailable", "Богдан спит. Try later."],
                    ].map(([code, meaning, solution]) => (
                      <tr key={code} className="border-b border-border/50 hover:bg-accent/30 transition-colors">
                        <td className="py-3 px-4 font-mono text-purple-400">{code}</td>
                        <td className="py-3 px-4">{meaning}</td>
                        <td className="py-3 px-4 text-muted-foreground">{solution}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Section>

            <Separator className="mb-12" />

            <Section id="rate-limits" title="Rate Limits">
              <p className="text-muted-foreground mb-4">
                We believe in fair usage. By &quot;fair&quot; we mean &quot;very limited.&quot;
              </p>
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { plan: "Free", limit: "2 req/hour", color: "text-zinc-400" },
                  { plan: "Premium", limit: "10 req/hour", color: "text-purple-400" },
                  { plan: "Enterprise", limit: "Call Bogdan", color: "text-amber-400" },
                ].map((rate) => (
                  <Card key={rate.plan} className="glass p-4 text-center">
                    <h4 className="font-semibold mb-1">{rate.plan}</h4>
                    <p className={`text-2xl font-bold ${rate.color}`}>{rate.limit}</p>
                  </Card>
                ))}
              </div>
            </Section>

            <Separator className="mb-12" />

            <Section id="premium" title="Premium">
              <p className="text-muted-foreground mb-4">
                Unlock exclusive features with Bogdan API Premium. Worth every cent (probably).
              </p>
              <Card className="glass p-6 bg-gradient-to-br from-purple-500/5 to-blue-500/5 border-purple-500/20">
                <h3 className="text-xl font-bold mb-2">Premium Features</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <ChevronRight className="h-4 w-4 text-purple-400" /> 10x more requests
                  </li>
                  <li className="flex items-center gap-2">
                    <ChevronRight className="h-4 w-4 text-purple-400" /> Priority support (Bogdan might reply)
                  </li>
                  <li className="flex items-center gap-2">
                    <ChevronRight className="h-4 w-4 text-purple-400" /> +1 respect from Bogdan
                  </li>
                  <li className="flex items-center gap-2">
                    <ChevronRight className="h-4 w-4 text-purple-400" /> Access to premium error messages
                  </li>
                </ul>
                <Link
                  href="/pricing"
                  className="mt-4 inline-flex items-center justify-center rounded-lg px-4 h-9 text-sm bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white shrink-0"
                >
                  See Pricing →
                </Link>
              </Card>
            </Section>

            <Separator className="mb-12" />

            <Section id="faq" title="FAQ">
              <div className="space-y-4">
                {[
                  {
                    q: "Is this API actually useful?",
                    a: "No. But it's hilarious.",
                  },
                  {
                    q: "Why does the API return random responses?",
                    a: "Because life is unpredictable. Embrace the chaos.",
                  },
                  {
                    q: "Who is Bogdan?",
                    a: "Nobody knows. Some say he's a developer. Others say he's a myth. We're pretty sure he's just a cat walking on a keyboard.",
                  },
                  {
                    q: "Can I use this in production?",
                    a: "Technically yes. Morally questionable. Legally? We don't have a lawyer.",
                  },
                  {
                    q: "How do I get enterprise support?",
                    a: "You don't. Enterprise support is calling Bogdan's phone number and hoping he picks up.",
                  },
                  {
                    q: "Is there a refund policy?",
                    a: "Refund? You paid? Why would you pay for this?",
                  },
                ].map((faq) => (
                  <Card key={faq.q} className="glass p-4">
                    <h4 className="font-semibold mb-1">{faq.q}</h4>
                    <p className="text-sm text-muted-foreground">{faq.a}</p>
                  </Card>
                ))}
              </div>
            </Section>
          </div>
        </div>
      </div>
    </div>
  )
}
