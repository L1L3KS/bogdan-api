"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  BookOpen,
  Cpu,
  DollarSign,
  Activity,
  FileText,
  Terminal,
  Home,
  Puzzle,
} from "lucide-react"

const searchItems = [
  { href: "/", label: "Home", icon: Home, keywords: "home main landing" },
  { href: "/docs", label: "Documentation", icon: BookOpen, keywords: "docs documentation guide" },
  { href: "/docs#installation", label: "Installation", icon: BookOpen, keywords: "install npm pip setup" },
  { href: "/docs#authentication", label: "Authentication", icon: BookOpen, keywords: "auth api key token" },
  { href: "/docs#quick-start", label: "Quick Start", icon: BookOpen, keywords: "quick start getting started" },
  { href: "/docs#examples", label: "Examples", icon: BookOpen, keywords: "examples code sample" },
  { href: "/docs#errors", label: "Errors", icon: BookOpen, keywords: "errors error handling" },
  { href: "/docs#rate-limits", label: "Rate Limits", icon: BookOpen, keywords: "rate limit throttling" },
  { href: "/docs#faq", label: "FAQ", icon: BookOpen, keywords: "faq questions help" },
  { href: "/reference", label: "API Reference", icon: Cpu, keywords: "api reference endpoints" },
  { href: "/playground", label: "Playground", icon: Terminal, keywords: "playground sandbox test try" },
  { href: "/pricing", label: "Pricing", icon: DollarSign, keywords: "pricing plans free premium enterprise" },
  { href: "/status", label: "Status", icon: Activity, keywords: "status uptime health" },
  { href: "/changelog", label: "Changelog", icon: FileText, keywords: "changelog release version" },
]

export function SearchDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const router = useRouter()

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Search documentation..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Pages">
          {searchItems.map((item) => {
            const Icon = item.icon
            return (
              <CommandItem
                key={item.href}
                onSelect={() => {
                  router.push(item.href)
                  onOpenChange(false)
                }}
              >
                <Icon className="mr-2 h-4 w-4" />
                <span>{item.label}</span>
              </CommandItem>
            )
          })}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
