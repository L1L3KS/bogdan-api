import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: {
    default: "Bogdan API - The Most Unreliable API Ever Created",
    template: "%s | Bogdan API",
  },
  description:
    "The most unreliable API ever created. Built with ❤️ and chaos. Try Bogdan API today!",
  keywords: ["api", "bogdan", "unreliable", "funny", "joke api"],
  authors: [{ name: "Bogdan" }],
  creator: "Bogdan",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Bogdan API",
    title: "Bogdan API - The Most Unreliable API Ever Created",
    description: "The most unreliable API ever created. Built with ❤️ and chaos.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bogdan API - The Most Unreliable API Ever Created",
    description: "The most unreliable API ever created. Built with ❤️ and chaos.",
  },
  icons: {
    icon: "/favicon.svg",
  },
  metadataBase: new URL("https://bogdan-api.vercel.app"),
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
