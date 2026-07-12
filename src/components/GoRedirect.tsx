"use client"

import { useEffect } from "react"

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
    window.location.href = `https://openrouter.ai/models/${modelId}`
  }, [slug])

  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <div className="text-center">
        <h2 className="text-lg font-semibold text-brand-ink mb-2">Redirecting to OpenRouter</h2>
        <p className="text-brand-ink-muted">Taking you to the model page on OpenRouter...</p>
      </div>
    </div>
  )
}
