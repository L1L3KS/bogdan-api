import Link from "next/link"
import { Zap, Heart } from "lucide-react"

const footerLinks = [
  {
    title: "Product",
    links: [
      { href: "/docs", label: "Documentation" },
      { href: "/reference", label: "API Reference" },
      { href: "/playground", label: "Playground" },
      { href: "/pricing", label: "Pricing" },
      { href: "/changelog", label: "Changelog" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/status", label: "API Status" },
      { href: "/docs#faq", label: "FAQ" },
      { href: "/docs#examples", label: "Examples" },
      { href: "/docs#sdk", label: "SDKs" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "https://github.com", label: "GitHub" },
      { href: "https://x.com", label: "X" },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background/80 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-blue-500">
                <Zap className="h-3.5 w-3.5 text-white" />
              </div>
              <span className="text-base font-semibold">
                Bogdan<span className="text-purple-400">API</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground mb-4 max-w-xs">
              The most unreliable API ever created. Built with ❤️ and chaos.
            </p>
          </div>
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold text-foreground mb-3">
                {group.title}
              </h3>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 pt-6 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Bogdan API. No rights reserved.
          </p>
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            Made with <Heart className="h-3 w-3 text-red-400" /> by Bogdan
          </p>
        </div>
      </div>
    </footer>
  )
}
