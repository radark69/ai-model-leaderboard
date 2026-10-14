"use client"

import { useState, useEffect } from "react"

export default function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent")
    if (!consent) setVisible(true)
  }, [])

  function updateGtagConsent(adStorage: "granted" | "denied") {
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("consent", "update", { ad_storage: adStorage, analytics_storage: "granted" })
    }
  }

  function accept() {
    localStorage.setItem("cookie-consent", "accepted")
    updateGtagConsent("granted")
    setVisible(false)
  }

  function decline() {
    localStorage.setItem("cookie-consent", "declined")
    updateGtagConsent("denied")
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-brand-surface/95 border-t border-brand-hairline backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center gap-4">
        <p className="text-brand-ink-muted text-xs leading-relaxed flex-1">
          This site uses cookies from Google AdSense for personalized advertising.
          Essential cookies are always active. You can accept or decline non-essential
          cookies. See our{" "}
          <a href="/privacy" className="text-terracotta hover:text-terracotta-light underline">
            Privacy Policy
          </a>{" "}
          for details.
        </p>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={decline}
            className="px-4 py-2 text-xs font-medium text-brand-ink-muted bg-brand-surface-elevated rounded-button hover:bg-brand-hairline transition-colors"
          >
            Decline
          </button>
          <button
            onClick={accept}
            className="px-4 py-2 text-sm font-semibold text-brand-ink bg-terracotta rounded-button hover:bg-terracotta-dark transition-all duration-200 hover:shadow-glow"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  )
}
