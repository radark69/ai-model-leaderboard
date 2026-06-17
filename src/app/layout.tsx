import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

const inter = Inter({ subsets: ["latin"] })

const BASE = "https://bestrankingai.com"

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: {
    default: "AI Model Tier List \u2014 Arena Rankings by Category",
    template: "%s \u2014 AI Model Tier List",
  },
  description:
    "AI model tier list ranking the best AI models for coding, image generation, reasoning, writing & general use. S/A/B/C/D tiers based on Arena AI ELO scores, updated weekly. Compare top AI models by community preference.",
  keywords: [
    "AI model tier list", "best AI models", "LLM rankings", "AI leaderboard",
    "Arena AI ELO", "coding AI ranking", "best language model", "AI comparison",
    "top AI models 2026", "OpenRouter rankings", "Chatbot Arena",
  ],
  openGraph: {
    type: "website",
    siteName: "AI Model Tier List",
    locale: "en_US",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "AI Model Tier List rankings" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@aimodeltierlist",
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: BASE,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
