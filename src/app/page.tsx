"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import {
  ArrowRight,
  Zap,
  Shield,
  Infinity as InfinityIcon,
  Banana,
  Coffee,
  Bug,
  Rocket,
  Code2,
  Cpu,
  Sparkles,
} from "lucide-react"
import { Card } from "@/components/ui/card"

const features = [
  {
    icon: Zap,
    title: "Blazingly Unreliable",
    description: "Our API responds with 99.9% unpredictability. Every request is a surprise!",
  },
  {
    icon: Shield,
    title: "Enterprise-Grade Chaos",
    description: "Trusted by over 3 developers worldwide. We guarantee at least one working endpoint.",
  },
  {
    icon: InfinityIcon,
    title: "Infinite Rate Limits",
    description: "Actually, it's like 2 requests per hour. But it sounds better this way.",
  },
  {
    icon: Banana,
    title: "Monkey Support",
    description: "Our premium plan includes actual monkey-powered customer support.",
  },
  {
    icon: Coffee,
    title: "Powered by Coffee",
    description: "Bogdan runs on coffee and existential dread. 100% caffeine uptime.",
  },
  {
    icon: Bug,
    title: "Features, Not Bugs",
    description: "Every error message is a carefully crafted feature. Probably.",
  },
]

const stats = [
  { label: "Total Requests", value: "42", suffix: "+" },
  { label: "Uptime (maybe)", value: "87", suffix: "%" },
  { label: "Happy Developers", value: "3", suffix: "" },
  { label: "Coffee Consumed", value: "∞", suffix: "" },
]

function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-purple-500/10 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-purple-500/5 via-blue-500/5 to-transparent blur-3xl" />
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-px w-px bg-purple-400/20 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 2 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 5,
          }}
        />
      ))}
    </div>
  )
}

export default function HomePage() {
  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden hero-gradient">
        <AnimatedBackground />
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-accent/50 text-sm text-muted-foreground mb-8">
              <Sparkles className="h-3.5 w-3.5 text-purple-400" />
              <span>Now with 50% more randomness</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
          >
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400 bg-clip-text text-transparent animate-gradient">
              Bogdan API
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl sm:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto"
          >
            &quot;The most unreliable API ever created.&quot;
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/docs"
              className="inline-flex items-center justify-center rounded-full px-8 h-12 text-base bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white shadow-lg hover:shadow-purple-500/25 transition-all duration-300 shrink-0"
            >
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              href="/reference"
              className="inline-flex items-center justify-center rounded-full px-8 h-12 text-base border border-border/50 hover:bg-accent/50 shrink-0"
            >
              <Code2 className="mr-2 h-4 w-4" />
              API Reference
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-foreground">
                  {stat.value}
                  <span className="text-purple-400">{stat.suffix}</span>
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Why Bogdan<span className="text-purple-400">API</span>?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Because sometimes you need an API that keeps you on your toes.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="glass p-6 h-full hover:border-purple-500/30 transition-colors group">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20 group-hover:from-purple-500/30 group-hover:to-blue-500/30 transition-colors">
                        <Icon className="h-5 w-5 text-purple-400" />
                      </div>
                      <h3 className="font-semibold">{feature.title}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 border-t border-border/50">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-12 hero-glow"
          >
            <Rocket className="h-12 w-12 text-purple-400 mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to Embrace Chaos?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
              Join 3 other developers who live on the edge. No registration required (we&apos;ll probably break it anyway).
            </p>
            <Link
              href="/playground"
              className="inline-flex items-center justify-center rounded-full px-8 h-12 text-base bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white shadow-lg hover:shadow-purple-500/25 transition-all duration-300 shrink-0"
            >
              Try It Now
              <Cpu className="ml-2 h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
