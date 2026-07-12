"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import type { Model, TierInfo } from "@/lib/types"
import ProviderIcon from "@/components/ProviderIcon"

const TIER_STYLES: Record<string, { color: string; label: string; glow: string }> = {
  S: { color: "text-amber-300 border-amber-500/40 bg-amber-500/10", label: "S", glow: "glow-amber" },
  A: { color: "text-teal-300 border-teal-500/40 bg-teal-500/10", label: "A", glow: "glow-teal" },
  B: { color: "text-emerald-300 border-emerald-500/40 bg-emerald-500/10", label: "B", glow: "glow-emerald" },
  C: { color: "text-terracotta-light border-terracotta/40 bg-terracotta/10", label: "C", glow: "glow-terracotta" },
  D: { color: "text-red-400 border-red-500/40 bg-red-500/10", label: "D", glow: "glow-red" },
}

const TIER_ORDER = ["S", "A", "B", "C", "D"]

function formatPrice(n: number) {
  if (n === 0) return "Free"
  const perM = n * 1_000_000
  if (perM < 0.01) return `$${perM.toFixed(4)}/1M`
  return `$${perM.toFixed(2)}/1M`
}

export default function TierList({
  models,
  categoryLabel,
}: {
  models: { model: Model; info: TierInfo }[]
  categoryLabel: string
}) {
  const [search, setSearch] = useState("")
  const [selectedTier, setSelectedTier] = useState("")

  const filtered = useMemo(() => {
    let result = models
    if (search) {
      const q = search.toLowerCase()
      result = result.filter(
        (m) =>
          m.model.name.toLowerCase().includes(q) ||
          m.model.provider.toLowerCase().includes(q),
      )
    }
    if (selectedTier) {
      result = result.filter((m) => m.info.tier === selectedTier)
    }
    return result
  }, [models, search, selectedTier])

  const topForChart = useMemo(() => models.slice(0, 10), [models])
  const maxElo = topForChart.length > 0 ? topForChart[0].info.score : 1
  const CHART_COLORS = ["#cc785c", "#e08a6e", "#e8a55a", "#5db8a6", "#34d399", "#60a5fa", "#a78bfa", "#f472b6", "#fb923c", "#cc785c"]

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-brand-ink mt-2 mb-1">
          {categoryLabel}
        </h1>
        <p className="text-brand-ink-muted text-sm">
          Arena AI ELO rankings &mdash; S (top 5%), A (top 20%), B (top 50%), C (top 80%), D (bottom 20%)
        </p>
      </div>

      {topForChart.length > 0 && (
        <div className="bg-brand-surface border border-brand-hairline rounded-card p-6 mb-8 relative overflow-hidden">
          <div className="orb orb-terracotta" style={{ width: 300, height: 300, top: -100, right: -80 }} />
          <h2 className="text-sm font-semibold text-brand-ink mb-4 relative z-10">Top 10 {categoryLabel} Models by ELO</h2>
          <div className="space-y-2 relative z-10">
            {topForChart.map(({ model, info }, i) => {
              const barWidth = (info.score / maxElo) * 100
              return (
                <div key={model.slug} className="flex items-center gap-3 group">
                  <span className="text-xs text-brand-ink-subtle w-5 text-right tabular-nums shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-xs text-brand-ink-muted w-48 truncate shrink-0">{model.name}</span>
                  <div className="flex-1 h-5 bg-brand-surface-elevated rounded-full overflow-hidden relative">
                    <div
                      className="h-full rounded-full shimmer-bar relative"
                      style={{
                        width: `${barWidth}%`,
                        background: `linear-gradient(90deg, ${CHART_COLORS[i % CHART_COLORS.length]}, ${CHART_COLORS[(i + 1) % CHART_COLORS.length]})`,
                        backgroundSize: "200% 100%",
                      }}
                    >
                      <div className="absolute inset-0 bg-shimmer-gradient shimmer-bar rounded-full" />
                    </div>
                  </div>
                  <span className="text-xs text-brand-ink tabular-nums w-12 text-right shrink-0 font-medium">
                    {info.score}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Search models..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-brand-surface border border-brand-hairline rounded-button pl-9 pr-4 py-2 text-sm text-brand-ink placeholder-brand-ink-subtle focus:outline-none focus:border-terracotta focus:ring-1 focus:ring-terracotta/30 w-56"
          />
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-brand-ink-subtle"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <div className="flex gap-1.5">
          {TIER_ORDER.map((t) => (
            <button
              key={t}
              onClick={() => setSelectedTier(selectedTier === t ? "" : t)}
              className={`px-3 py-1.5 rounded-button text-xs font-medium transition-all duration-200 border ${
                selectedTier === t
                  ? `${TIER_STYLES[t].color} ${TIER_STYLES[t].glow}`
                  : "bg-brand-surface text-brand-ink-muted border-brand-hairline hover:border-brand-hairline-strong"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="hidden md:block">
        <table className="w-full">
          <thead>
            <tr className="border-b border-brand-hairline">
              <th className="py-3 pr-2 text-left text-xs font-medium text-brand-ink-subtle uppercase tracking-wider w-10">
                #
              </th>
              <th className="py-3 px-2 text-left text-xs font-medium text-brand-ink-subtle uppercase tracking-wider">
                Model
              </th>
              <th className="py-3 px-2 text-left text-xs font-medium text-brand-ink-subtle uppercase tracking-wider w-16">
                Tier
              </th>
              <th className="py-3 px-2 text-right text-xs font-medium text-brand-ink-subtle uppercase tracking-wider w-20">
                ELO
              </th>
              <th className="py-3 px-2 text-right text-xs font-medium text-brand-ink-subtle uppercase tracking-wider w-24">
                Input/1M
              </th>
              <th className="py-3 px-2 text-right text-xs font-medium text-brand-ink-subtle uppercase tracking-wider w-24">
                Output/1M
              </th>
              <th className="py-3 pl-2 text-right text-xs font-medium text-brand-ink-subtle uppercase tracking-wider w-24">
                Use
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(({ model, info }, i) => {
              const tierStyle = TIER_STYLES[info.tier]
              return (
                <tr
                  key={model.slug}
                  className="border-b border-brand-hairline/50 hover:bg-brand-surface-elevated/20 transition-all duration-200 group"
                  style={{ animationDelay: `${i * 30}ms` }}
                >
                  <td className="py-3 pr-2 text-sm text-brand-ink-subtle tabular-nums">
                    {i + 1}
                  </td>
                  <td className="py-3 px-2">
                    <Link
                      href={`/models/${model.slug}`}
                      className="flex items-center gap-2 group/link"
                    >
                      <ProviderIcon provider={model.provider} size={18} />
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-brand-ink group-hover/link:text-terracotta transition-colors">
                          {model.name}
                        </span>
                        <span className="text-xs text-brand-ink-muted">
                          {model.provider}
                        </span>
                      </div>
                    </Link>
                  </td>
                  <td className="py-3 px-2">
                    {tierStyle && (
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-xs font-bold ${tierStyle.color} ${tierStyle.glow}`}
                      >
                        {tierStyle.label}
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-2 text-right text-sm text-brand-ink tabular-nums font-medium">
                    {info.score}
                  </td>
                  <td className="py-3 px-2 text-right text-sm text-brand-ink-muted tabular-nums">
                    {formatPrice(model.input_price)}
                  </td>
                  <td className="py-3 px-2 text-right text-sm text-brand-ink-muted tabular-nums">
                    {formatPrice(model.output_price)}
                  </td>
                  <td className="py-3 pl-2 text-right">
                    <a
                      href={`/go/${model.slug}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-block text-xs bg-terracotta hover:bg-terracotta-dark text-brand-ink px-3 py-1.5 rounded-button transition-all duration-200 font-medium hover:shadow-glow"
                    >
                      Use
                    </a>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="md:hidden space-y-2">
        {filtered.map(({ model, info }, i) => {
          const tierStyle = TIER_STYLES[info.tier]
          return (
            <Link
              key={model.slug}
              href={`/models/${model.slug}`}
              className="flex items-center gap-3 bg-brand-surface border border-brand-hairline rounded-card p-4 hover:border-terracotta/30 hover:shadow-card-hover transition-all duration-200"
            >
              <span className="text-xs text-brand-ink-subtle tabular-nums w-6 shrink-0">
                {i + 1}
              </span>
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <ProviderIcon provider={model.provider} size={16} />
                  <div>
                    <div className="text-sm font-medium text-brand-ink truncate">
                      {model.name}
                    </div>
                    <div className="text-xs text-brand-ink-muted truncate">
                      {model.provider}
                    </div>
                  </div>
                </div>
              {tierStyle && (
                <span
                  className={`shrink-0 px-2 py-0.5 rounded text-xs font-bold ${tierStyle.color} ${tierStyle.glow}`}
                >
                  {tierStyle.label}
                </span>
              )}
              <span className="shrink-0 text-xs text-brand-ink tabular-nums font-medium">
                {info.score}
              </span>
              <a
                href={`/go/${model.slug}`}
                onClick={(e) => e.stopPropagation()}
                className="shrink-0 text-xs bg-terracotta hover:bg-terracotta-dark text-brand-ink px-3 py-1.5 rounded-button transition-all duration-200 font-medium hover:shadow-glow"
              >
                Use
              </a>
            </Link>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <p className="text-brand-ink-subtle text-center py-12">
          No models match your search.
        </p>
      )}
    </div>
  )
}
