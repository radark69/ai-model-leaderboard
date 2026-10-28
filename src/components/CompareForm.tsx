"use client"

import { useState, useMemo, useEffect } from "react"
import Link from "next/link"
import type { Model } from "@/lib/types"
import { CATEGORIES } from "@/lib/types"
import ProviderIcon from "@/components/ProviderIcon"

export default function CompareForm({ models }: { models: Model[] }) {
  // Default to the top two ranked models so the page opens with a live
  // comparison instead of an empty state.
  const ranked = useMemo(() => models.filter((m) => m.tiers["general"] != null), [models])
  const [slugA, setSlugA] = useState(ranked[0]?.slug ?? "")
  const [slugB, setSlugB] = useState(ranked[1]?.slug ?? "")

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const first = params.get("a")
    const second = params.get("b")
    if (first && models.some(m => m.slug === first)) setSlugA(first)
    if (second && models.some(m => m.slug === second)) setSlugB(second)
  }, [models])

  const a = useMemo(() => models.find((m) => m.slug === slugA), [models, slugA])
  const b = useMemo(() => models.find((m) => m.slug === slugB), [models, slugB])

  // Canonical tier palette — matches @/components/ui/badge
  const TIER_BG: Record<string, string> = {
    S: "bg-amber-500/15 text-amber-300",
    A: "bg-emerald-500/15 text-emerald-300",
    B: "bg-sky-500/15 text-sky-300",
    C: "bg-zinc-500/15 text-zinc-300",
    D: "bg-rose-500/15 text-rose-300",
  }

  function getWinner(catId: string): "a" | "b" | null {
    if (!a || !b) return null
    const infoA = a.tiers[catId]
    const infoB = b.tiers[catId]
    if (!infoA && !infoB) return null
    if (!infoA) return "b"
    if (!infoB) return "a"
    if (infoA.score > infoB.score) return "a"
    if (infoB.score > infoA.score) return "b"
    return null
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-center gap-2 text-sm text-brand-ink-muted mb-6">
        <Link href="/" className="hover:text-terracotta transition-colors">
          Home
        </Link>
        <span className="text-brand-hairline">/</span>
        <span className="text-brand-ink">Compare</span>
      </div>

      <h1 className="text-3xl font-bold text-brand-ink mb-2">Compare AI Models</h1>
      <p className="text-brand-ink-muted mb-2">
        Select two models to compare ELO scores, pricing, context windows, and tier rankings side by side.
      </p>
      <p className="text-brand-ink-muted text-sm mb-8">
        Our comparison tool evaluates any two AI models across all four categories — general,
        coding, image generation, and vision. See which model wins in each
        category and find the best AI for your needs.
      </p>
      <h2 className="text-lg font-semibold text-brand-ink mb-4">Select Models to Compare</h2>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div>
          <label className="block text-xs text-brand-ink-subtle mb-1.5 uppercase tracking-wider">
            Model A
          </label>
          <select
            value={slugA}
            onChange={(e) => setSlugA(e.target.value)}
            className="w-full bg-brand-surface border border-brand-hairline rounded-button px-4 py-2.5 text-sm text-brand-ink focus:outline-none focus:border-terracotta focus:ring-1 focus:ring-terracotta/30"
          >
            <option value="">Select a model...</option>
            {models.map((m) => (
              <option key={m.slug} value={m.slug}>
                {m.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs text-brand-ink-subtle mb-1.5 uppercase tracking-wider">
            Model B
          </label>
          <select
            value={slugB}
            onChange={(e) => setSlugB(e.target.value)}
            className="w-full bg-brand-surface border border-brand-hairline rounded-button px-4 py-2.5 text-sm text-brand-ink focus:outline-none focus:border-terracotta focus:ring-1 focus:ring-terracotta/30"
          >
            <option value="">Select a model...</option>
            {models.map((m) => (
              <option key={m.slug} value={m.slug}>
                {m.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {a && b && (
        <div>
          <h2 className="text-lg font-semibold text-brand-ink mb-4">Category Comparison</h2>
          <div className="grid grid-cols-[1fr_1fr_1fr] gap-4 mb-6">
            <div />
            <div className="bg-brand-surface rounded-card-lg border border-brand-hairline p-4 text-center">
              <Link
                href={`/models/${a.slug}`}
                className="text-brand-ink font-semibold hover:text-terracotta"
              >
                {a.name}
              </Link>
              <p className="flex items-center justify-center gap-1 text-xs text-brand-ink-muted mt-1">
                <ProviderIcon provider={a.provider} modelName={a.name} size={14} />
                {a.provider}
              </p>
            </div>
            <div className="bg-brand-surface rounded-card-lg border border-brand-hairline p-4 text-center">
              <Link
                href={`/models/${b.slug}`}
                className="text-brand-ink font-semibold hover:text-terracotta"
              >
                {b.name}
              </Link>
              <p className="flex items-center justify-center gap-1 text-xs text-brand-ink-muted mt-1">
                <ProviderIcon provider={b.provider} modelName={b.name} size={14} />
                {b.provider}
              </p>
            </div>
          </div>

          <table className="w-full">
            <thead>
              <tr className="border-b border-brand-hairline text-left">
                <th className="py-3 pr-4 text-sm font-medium text-brand-ink-subtle w-32">
                  Category
                </th>
                <th className="py-3 px-4 text-sm font-medium text-brand-ink-subtle text-right">
                  {a.name}
                </th>
                <th className="py-3 px-4 text-sm font-medium text-brand-ink-subtle text-right">
                  {b.name}
                </th>
              </tr>
            </thead>
            <tbody>
              {CATEGORIES.map((cat) => {
                const infoA = a.tiers[cat.id]
                const infoB = b.tiers[cat.id]
                const winner = getWinner(cat.id)
                return (
                  <tr
                    key={cat.id}
                    className="border-b border-brand-hairline/50 hover:bg-brand-surface-elevated/10 transition-colors"
                  >
                    <td className="py-3 pr-4 text-sm text-brand-ink-muted">
                      <Link
                        href={`/tier/${cat.id}`}
                        className="hover:text-terracotta"
                      >
                        {cat.label}
                      </Link>
                    </td>
                    <td className={`py-3 px-4 text-right ${winner === "a" ? "bg-emerald-500/10" : ""}`}>
                      {infoA ? (
                        <div className="flex flex-col items-end gap-0.5">
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded text-xs font-bold ${TIER_BG[infoA.tier] ?? "bg-brand-surface-elevated text-brand-ink-muted"}`}
                          >
                            {infoA.tier}
                          </span>
                          <span className="text-xs text-brand-ink-muted tabular-nums">
                            {infoA.score} ELO
                          </span>
                          {winner === "a" && (
                            <span className="text-[10px] text-emerald-400 font-medium">
                              Winner
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="text-xs text-brand-ink-subtle">
                          &mdash;
                        </span>
                      )}
                    </td>
                    <td className={`py-3 px-4 text-right ${winner === "b" ? "bg-emerald-500/10" : ""}`}>
                      {infoB ? (
                        <div className="flex flex-col items-end gap-0.5">
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded text-xs font-bold ${TIER_BG[infoB.tier] ?? "bg-brand-surface-elevated text-brand-ink-muted"}`}
                          >
                            {infoB.tier}
                          </span>
                          <span className="text-xs text-brand-ink-muted tabular-nums">
                            {infoB.score} ELO
                          </span>
                          {winner === "b" && (
                            <span className="text-[10px] text-emerald-400 font-medium">
                              Winner
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="text-xs text-brand-ink-subtle">
                          &mdash;
                        </span>
                      )}
                    </td>
                  </tr>
                )
              })}

              <tr>
                <td className="py-3 pr-4 text-sm text-brand-ink-muted">Use</td>
                <td className="py-3 px-4 text-right">
                  <a
                    href={`/go/${a.slug}`}
                    className="inline-block text-xs bg-terracotta hover:bg-terracotta-dark text-brand-ink px-4 py-1.5 rounded-button transition-all duration-200 hover:shadow-glow"
                  >
                    Use &rarr;
                  </a>
                </td>
                <td className="py-3 px-4 text-right">
                  <a
                    href={`/go/${b.slug}`}
                    className="inline-block text-xs bg-terracotta hover:bg-terracotta-dark text-brand-ink px-4 py-1.5 rounded-button transition-all duration-200 hover:shadow-glow"
                  >
                    Use &rarr;
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {!a && !b && (
        <p className="text-brand-ink-subtle text-center py-12">
          Select two models above to compare their tier rankings.
        </p>
      )}
    </div>
  )
}

