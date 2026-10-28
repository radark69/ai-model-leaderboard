"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { Search, X } from "lucide-react"
import type { Model } from "@/lib/types"

interface SearchBarProps {
  models: Model[]
}

export default function SearchBar({ models }: SearchBarProps) {
  const [query, setQuery] = useState("")
  const [focused, setFocused] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const filtered = query.trim()
    ? models.filter((m) =>
        m.name.toLowerCase().includes(query.toLowerCase()) ||
        m.provider.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 20)
    : []

  const showResults = focused && query.trim().length > 0

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        inputRef.current?.focus()
      }
      if (e.key === "Escape") {
        setQuery("")
        inputRef.current?.blur()
      }
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [])

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div
        className={`flex items-center gap-3 w-full bg-brand-surface border rounded-2xl px-5 py-4 transition-all duration-200 ${
          focused
            ? "border-terracotta/50 shadow-glow"
            : "border-brand-hairline hover:border-brand-hairline-strong"
        }`}
      >
        <Search size={20} className="text-brand-ink-muted shrink-0" />
        <input
          ref={inputRef}
          type="text"
          aria-label="Search all models"
          placeholder={`Search all ${models.length} models…`}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 200)}
          className="flex-1 bg-transparent text-brand-ink placeholder:text-brand-ink-subtle focus:outline-none text-base"
        />
        {query && (
          <button aria-label="Clear all-model search" onClick={() => { setQuery(""); inputRef.current?.focus() }} className="text-brand-ink-subtle hover:text-brand-ink transition-colors">
            <X size={18} />
          </button>
        )}
        <kbd className="hidden md:inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-brand-ink-subtle bg-brand-canvas border border-brand-hairline rounded-md">
          <span className="text-[10px]">⌘</span>K
        </kbd>
      </div>

      {showResults && filtered.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-brand-surface border border-brand-hairline rounded-xl shadow-2xl overflow-hidden z-50 animate-fade-in-up">
          {filtered.map((m) => {
            const tiers = Object.entries(m.tiers).filter(([, t]) => t != null)
            const bestTier = tiers.length > 0
              ? tiers.sort((a, b) => (a[1]?.score ?? 0) - (b[1]?.score ?? 0)).reverse()[0]
              : null
            return (
              <Link
                key={m.slug}
                href={`/models/${m.slug}`}
                className="flex items-center gap-3 px-5 py-3 hover:bg-brand-surface-elevated transition-colors border-b border-brand-hairline/50 last:border-b-0"
              >
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-brand-ink truncate">{m.name}</div>
                  <div className="text-xs text-brand-ink-muted truncate">{m.provider}</div>
                </div>
                {bestTier && (
                  <span className={`shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-extrabold ${
                    bestTier[1]?.tier === "S" ? "bg-terracotta/20 text-terracotta" :
                    bestTier[1]?.tier === "A" ? "bg-amber/20 text-amber-light" :
                    bestTier[1]?.tier === "B" ? "bg-blue-500/20 text-blue-300" :
                    "bg-brand-surface-soft text-brand-ink-muted"
                  }`}>
                    {bestTier[1]?.tier}
                  </span>
                )}
              </Link>
            )
          })}
        </div>
      )}

      {showResults && filtered.length === 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-brand-surface border border-brand-hairline rounded-xl shadow-2xl p-8 text-center z-50 animate-fade-in-up">
          <p className="text-brand-ink-muted text-sm">No models found for &ldquo;{query}&rdquo;</p>
        </div>
      )}
    </div>
  )
}

