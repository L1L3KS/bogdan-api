"use client"

import { motion } from "framer-motion"
import { FileText, Sparkles, Bug, Zap, Rocket, Coffee, Trash2, Brain } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

const releases = [
  {
    version: "v3.14",
    date: "March 14, 2024",
    icon: Brain,
    color: "from-purple-500 to-pink-500",
    changes: [
      { type: "feature", text: "Introduced π-powered response generation" },
      { type: "feature", text: "Added Russian language support (whether you want it or not)" },
      { type: "bugfix", text: "Fixed bug where API worked correctly (it now works incorrectly again)" },
      { type: "feature", text: "New /v1/bogdan/confuse endpoint" },
    ],
  },
  {
    version: "v3.0",
    date: "February 28, 2024",
    icon: Rocket,
    color: "from-blue-500 to-cyan-500",
    changes: [
      { type: "feature", text: "Complete rewrite in Rust (just kidding, it's still JavaScript)" },
      { type: "feature", text: "Added enterprise support: Bogdan now reads your emails" },
      { type: "bugfix", text: "Reduced response time from 3 days to 5 seconds" },
      { type: "feature", text: "New premium error messages" },
    ],
  },
  {
    version: "v2.0",
    date: "January 15, 2024",
    icon: Zap,
    color: "from-yellow-500 to-orange-500",
    changes: [
      { type: "feature", text: "API now returns 50% more random responses" },
      { type: "feature", text: "Added DELETE /v1/bogdan/motivation endpoint" },
      { type: "bugfix", text: "Fixed issue where API sometimes worked correctly" },
      { type: "feature", text: "New premium tier: +1 respect" },
    ],
  },
  {
    version: "v1.0",
    date: "December 1, 2023",
    icon: Coffee,
    color: "from-green-500 to-teal-500",
    changes: [
      { type: "feature", text: "Initial release of Bogdan API" },
      { type: "feature", text: "Basic /v1/bogdan/ask endpoint" },
      { type: "feature", text: "Support for 2 programming languages (neither works well)" },
      { type: "feature", text: "Documentation that raises more questions than answers" },
    ],
  },
  {
    version: "v0.5-beta",
    date: "November 15, 2023",
    icon: Bug,
    color: "from-red-500 to-rose-500",
    changes: [
      { type: "feature", text: "Beta release to 3 brave testers" },
      { type: "bugfix", text: "API now returns actual errors instead of just 'No'" },
      { type: "feature", text: "Added rate limiting (2 requests per hour)" },
      { type: "feature", text: "Bogdan learned to say 'Сам думай'" },
    ],
  },
  {
    version: "v0.1-alpha",
    date: "October 1, 2023",
    icon: Trash2,
    color: "from-gray-500 to-zinc-500",
    changes: [
      { type: "feature", text: "Proof of concept: Bogdan's first API" },
      { type: "feature", text: "Could only respond with 'Нормально'" },
      { type: "bugfix", text: "Fixed typo in 'Bogdan' (was 'Bogdam')" },
      { type: "feature", text: "Bogdan learned Node.js (sort of)" },
    ],
  },
]

export default function ChangelogPage() {
  return (
    <div className="relative">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-accent/50 text-sm text-muted-foreground mb-4">
            <FileText className="h-3.5 w-3.5 text-purple-400" />
            <span>Changelog</span>
          </div>
          <h1 className="text-4xl font-bold mb-2">Changelog</h1>
          <p className="text-lg text-muted-foreground">
            Every breaking change, terrible decision, and accidental feature.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-12">
            {releases.map((release, i) => {
              const Icon = release.icon
              return (
                <motion.div
                  key={release.version}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="relative pl-16"
                >
                  <div
                    className={`absolute left-4 -translate-x-1/2 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${release.color} shadow-lg`}
                  >
                    <Icon className="h-5 w-5 text-white" />
                  </div>

                  <div className="mb-4">
                    <div className="flex items-center gap-3 mb-1">
                      <h2 className="text-2xl font-bold">{release.version}</h2>
                      <Badge variant="secondary" className="text-xs">
                        {release.date}
                      </Badge>
                    </div>
                  </div>

                  <Card className="glass p-6">
                    <div className="space-y-3">
                      {release.changes.map((change) => (
                        <div key={change.text} className="flex items-start gap-3 text-sm">
                          {change.type === "feature" ? (
                            <Sparkles className="h-4 w-4 text-purple-400 mt-0.5 shrink-0" />
                          ) : (
                            <Bug className="h-4 w-4 text-green-400 mt-0.5 shrink-0" />
                          )}
                          <span className="text-muted-foreground">{change.text}</span>
                        </div>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
