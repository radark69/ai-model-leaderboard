"use client"

import { useEffect } from "react"

const AFFILIATE = "YOUR_AFFILIATE_ID"

export default function GoRedirect({ slug }: { slug: string }) {
  useEffect(() => {
    const modelId = slug.replace(/--/g, "/")
    window.location.href = `https://openrouter.ai/models/${modelId}?affiliate=${AFFILIATE}`
  }, [slug])

  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <p className="text-zinc-400">Redirecting to OpenRouter...</p>
    </div>
  )
}
