import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import AdBanner from "@/components/AdBanner"

const inter = Inter({ subsets: ["latin"] })

const BASE = "https://ai-model-leaderboard.vercel.app"

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: {
    default: "AI Model Tier List \u2014 Arena Rankings by Category",
    template: "%s \u2014 AI Model Tier List",
  },
  description:
    "AI model tier list ranking the best AI models for coding, image generation, reasoning, writing & general use. S/A/B/C/D tiers based on Arena AI ELO scores, updated weekly. Compare top AI models by community preference.",
  openGraph: {
    type: "website",
    siteName: "AI Model Tier List",
    images: [{ url: "/og-image.svg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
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
