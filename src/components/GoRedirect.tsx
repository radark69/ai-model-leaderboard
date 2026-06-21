"use client"

import { useEffect } from "react"

const AFFILIATE = "YOUR_AFFILIATE_ID"

export default function GoRedirect({ slug }: { slug: string }) {
  useEffect(() => {
    const modelId = slug.replace(/--/g, "/")
    if (typeof window !== "undefined" && "gtag" in window) {
      const gtag = (window as any).gtag
      gtag("event", "affiliate_click", {
        event_category: "engagement",
        event_label: slug,
        value: 1,
      })
    }
    window.location.href = `https://openrouter.ai/models/${modelId}?affiliate=${AFFILIATE}`
  }, [slug])

  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <p className="text-zinc-400">Redirecting to OpenRouter...</p>
    </div>
  )
}
