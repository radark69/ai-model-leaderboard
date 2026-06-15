import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import AdBanner from "@/components/AdBanner"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "AI Model Leaderboard \u2014 Compare Prices, Context & Providers",
  description:
    "Weekly updated leaderboard of AI models from OpenRouter. Compare pricing, context windows, providers, and licenses. Free, no account needed.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        {children}
        <AdBanner />
      </body>
    </html>
  )
}
