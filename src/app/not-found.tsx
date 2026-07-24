"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Search, ArrowLeft, Zap } from "lucide-react"

export default function NotFound() {
  return (
    <div className="relative min-h-[80vh] flex items-center justify-center">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-purple-500/5 blur-3xl" />
      </div>

      <div className="relative z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex justify-center mb-6">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-purple-500/20">
              <Search className="h-10 w-10 text-purple-400" />
            </div>
          </div>

          <h1 className="text-8xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              404
            </span>
          </h1>

          <p className="text-xl text-muted-foreground mb-2">
            Богдан не нашёл эту страницу.
          </p>

          <p className="text-sm text-muted-foreground mb-8 max-w-md mx-auto">
            Either this page never existed, or Bogdan deleted it by accident. Both are equally likely.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full px-6 h-10 text-sm bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white shrink-0"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Go Home
            </Link>
            <Link
              href="/docs"
              className="inline-flex items-center justify-center rounded-full px-6 h-10 text-sm border border-border/50 hover:bg-accent/50 shrink-0"
            >
              <Zap className="mr-2 h-4 w-4" />
              Read the Docs
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
