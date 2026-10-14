import type { Metadata } from "next"
import { Inter } from "next/font/google"
import Script from "next/script"
import "./globals.css"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import CookieConsent from "@/components/CookieConsent"

const inter = Inter({ subsets: ["latin"] })

const BASE = "https://bestrankingai.com"

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: {
    default: "Best Ranking AI Models \u2014 Tier List & Leaderboard 2026",
    template: "%s \u2014 Best Ranking AI",
  },
  description:
    "Best ranking AI models compared in one leaderboard. S/A/B/C/D tiers based on Arena AI ELO scores, updated weekly. 340+ AI models from 50+ providers.",
  keywords: [
    "best ranking ai", "AI model tier list", "best AI models", "LLM rankings",
    "AI leaderboard", "Arena AI ELO", "best AI model ranking",
    "coding AI ranking", "best language model", "AI comparison",
    "top AI models 2026", "OpenRouter rankings", "Chatbot Arena",
    "GPT-4 tier", "Claude ranking", "Llama comparison", "AI model pricing",
    "open source LLM ranking", "best coding AI", "AI model benchmark 2026",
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
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "AI Model Tier List rankings" }],
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },

}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta name="google-adsense-account" content="ca-pub-1690423411306270" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        <link rel="mask-icon" href="/favicon.svg" color="#12100e" />
        <meta httpEquiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; connect-src 'self' https://www.google-analytics.com https://cloudflareinsights.com; font-src 'self' data:; frame-src 'none'; object-src 'none'" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.google-analytics.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": "https://bestrankingai.com/#website",
                  url: "https://bestrankingai.com",
                  name: "Best Ranking AI \u2014 AI Model Tier List & Leaderboard",
                  description: "Best ranking AI models compared in one leaderboard. AI model tier list ranking the best AI models for general use, coding, image generation & vision.",
                },
                {
                  "@type": "Organization",
                  "@id": "https://bestrankingai.com/#organization",
                  url: "https://bestrankingai.com",
                  name: "AI Model Tier List",
                  logo: "https://bestrankingai.com/og-image.png",
                },
              ],
            }),
          }}
        />
      </head>
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-V7BKY8VY04"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-V7BKY8VY04');
          `}
        </Script>
        {process.env.NEXT_PUBLIC_ADSENSE_CLIENT && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_CLIENT}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  )
}
