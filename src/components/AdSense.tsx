"use client"

import { useEffect } from "react"

declare global {
  interface Window {
    adsbygoogle: unknown[]
    gtag: (...args: unknown[]) => void
  }
}

interface AdSenseProps {
  slot: string
  className?: string
  style?: React.CSSProperties
  layout?: "horizontal" | "vertical" | "rectangle" | "fluid"
}

const layoutStyles: Record<string, React.CSSProperties> = {
  horizontal: { display: "block", minWidth: 320, maxWidth: 970, width: "100%", height: 90 },
  vertical: { display: "block", width: 160, height: 600 },
  rectangle: { display: "block", width: 336, height: 280 },
  fluid: { display: "block", minWidth: 320, width: "100%", maxWidth: 970 },
}

export default function AdSense({ slot, className, style, layout = "fluid" }: AdSenseProps) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT

  if (!client) return null

  useEffect(() => {
    ;(window.adsbygoogle = window.adsbygoogle || []).push({})
  }, [])

  return (
    <ins
      className={`adsbygoogle ${className || ""}`}
      style={{ ...layoutStyles[layout], ...style }}
      data-ad-client={client}
      data-ad-slot={slot}
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
  )
}