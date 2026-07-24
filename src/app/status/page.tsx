"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Activity, Clock, ArrowUpRight, AlertTriangle } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

type Status = "online" | "maintenance" | "offline"

const statusConfig: Record<Status, { label: string; color: string; message: string }> = {
  online: {
    label: "All Systems Normal",
    color: "text-green-400 bg-green-500/10 border-green-500/20",
    message: "Bogdan is awake and responding (sometimes correctly).",
  },
  maintenance: {
    label: "Scheduled Maintenance",
    color: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20",
    message: "Bogdan is taking a nap. We'll be back soon. Probably.",
  },
  offline: {
    label: "Bogdan is Sleeping",
    color: "text-red-400 bg-red-500/10 border-red-500/20",
    message: "Богдан спит. Try again later. Or don't. We don't care.",
  },
}

const services = [
  { name: "GET /v1/bogdan/status", status: "online" as Status },
  { name: "POST /v1/bogdan/ask", status: "online" as Status },
  { name: "DELETE /v1/bogdan/motivation", status: "offline" as Status },
  { name: "Authentication", status: "online" as Status },
  { name: "Documentation", status: "maintenance" as Status },
  { name: "Playground", status: "online" as Status },
]

const incidents = [
  {
    date: "2024-01-15",
    title: "Bogdan forgot the server password",
    status: "resolved",
    description: "Server was down for 3 hours while Bogdan tried to remember his password. It was 'password123'.",
  },
  {
    date: "2024-02-28",
    title: "API returned only Russian responses",
    status: "resolved",
    description: "All English responses were temporarily replaced with Russian. This is now a feature.",
  },
  {
    date: "2024-03-14",
    title: "Pi day outage",
    status: "resolved",
    description: "Server crashed because Bogdan tried to calculate pi to infinite precision.",
  },
]

export default function StatusPage() {
  const [currentStatus, setCurrentStatus] = useState<Status>("online")
  const [uptime, setUptime] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      const statuses: Status[] = ["online", "online", "online", "maintenance", "offline", "online"]
      setCurrentStatus(statuses[Math.floor(Math.random() * statuses.length)])
      setUptime((prev) => {
        if (currentStatus === "online") return prev + 1
        return Math.max(0, prev - 2)
      })
    }, 8000)
    return () => clearInterval(interval)
  }, [currentStatus])

  const config = statusConfig[currentStatus]

  return (
    <div className="relative">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Activity className="h-4 w-4" />
            <span>System Status</span>
          </div>
          <h1 className="text-4xl font-bold mb-2">API Status</h1>
          <p className="text-lg text-muted-foreground">
            Current status of Bogdan API services. Updated whenever Bogdan feels like it.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStatus}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`glass rounded-2xl p-8 mb-8 border ${config.color}`}
          >
            <div className="flex items-center gap-4 mb-4">
              <div
                className={`h-4 w-4 rounded-full animate-pulse ${
                  currentStatus === "online"
                    ? "bg-green-400 status-online"
                    : currentStatus === "maintenance"
                      ? "bg-yellow-400 status-maintenance"
                      : "bg-red-400 status-offline"
                }`}
              />
              <div>
                <h2 className="text-xl font-bold">{config.label}</h2>
                <p className="text-sm text-muted-foreground">{config.message}</p>
              </div>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                Uptime: {uptime}%
              </span>
            </div>
          </motion.div>
        </AnimatePresence>

        <Card className="glass p-6 mb-8">
          <h2 className="text-lg font-semibold mb-4">Services</h2>
          <div className="space-y-3">
            {services.map((service) => {
              const serviceStatus = statusConfig[service.status]
              return (
                <div
                  key={service.name}
                  className="flex items-center justify-between py-2 border-b border-border/50 last:border-0"
                >
                  <span className="text-sm font-mono">{service.name}</span>
                  <Badge
                    className={
                      service.status === "online"
                        ? "bg-green-500/20 text-green-400 border-green-500/30"
                        : service.status === "maintenance"
                          ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                          : "bg-red-500/20 text-red-400 border-red-500/30"
                    }
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full mr-1.5 ${
                        service.status === "online"
                          ? "bg-green-400"
                          : service.status === "maintenance"
                            ? "bg-yellow-400"
                            : "bg-red-400"
                      }`}
                    />
                    {serviceStatus.label}
                  </Badge>
                </div>
              )
            })}
          </div>
        </Card>

        <Card className="glass p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            <h2 className="text-lg font-semibold">Past Incidents</h2>
          </div>
          <div className="space-y-4">
            {incidents.map((incident) => (
              <div key={incident.title} className="border-l-2 border-border pl-4 py-1">
                <div className="flex items-center gap-2 mb-1">
                  <Badge
                    className={
                      incident.status === "resolved"
                        ? "bg-green-500/20 text-green-400 border-green-500/30"
                        : "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                    }
                  >
                    {incident.status}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{incident.date}</span>
                </div>
                <h3 className="font-semibold text-sm">{incident.title}</h3>
                <p className="text-xs text-muted-foreground">{incident.description}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
