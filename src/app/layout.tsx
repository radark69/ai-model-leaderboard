import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import AdBanner from "@/components/AdBanner"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "AI Model Tier List \u2014 Arena Rankings by Category",
  description:
    "Community-ranked AI model tier lists for coding, image generation, reasoning, writing & general. Based on Arena AI ELO scores, updated weekly.",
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
