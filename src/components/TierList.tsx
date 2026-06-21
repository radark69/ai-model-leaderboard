"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import type { Model, TierInfo } from "@/lib/types"
import ProviderIcon from "@/components/ProviderIcon"

const TIER_STYLES: Record<string, { color: string; label: string }> = {
  S: { color: "text-violet-400 border-violet-500/30 bg-violet-500/10", label: "S" },
  A: { color: "text-blue-400 border-blue-500/30 bg-blue-500/10", label: "A" },
  B: { color: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10", label: "B" },
  C: { color: "text-amber-400 border-amber-500/30 bg-amber-500/10", label: "C" },
  D: { color: "text-red-400 border-red-500/30 bg-red-500/10", label: "D" },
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
  const CHART_COLORS = ["#a78bfa", "#818cf8", "#60a5fa", "#38bdf8", "#2dd4bf", "#34d399", "#f59e0b", "#f97316", "#ef4444", "#a78bfa"]

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mt-2 mb-1">
          {categoryLabel}
        </h1>
        <p className="text-zinc-400 text-sm">
          Arena AI ELO rankings &mdash; S (top 5%), A (top 20%), B (top 50%), C (top 80%), D (bottom 20%)
        </p>
      </div>

      {/* Top 10 ELO Bar Chart */}
      {topForChart.length > 0 && (
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 mb-8">
          <h2 className="text-sm font-semibold text-white mb-4">Top 10 {categoryLabel} Models by ELO</h2>
          <div className="space-y-2">
            {topForChart.map(({ model, info }, i) => {
              const barWidth = (info.score / maxElo) * 100
              return (
                <div key={model.slug} className="flex items-center gap-3">
                  <span className="text-xs text-zinc-500 w-5 text-right tabular-nums shrink-0">{i + 1}</span>
                  <span className="text-xs text-zinc-300 w-48 truncate shrink-0">{model.name}</span>
                  <div className="flex-1 h-4 bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${barWidth}%`, backgroundColor: CHART_COLORS[i % CHART_COLORS.length] }}
                    />
                  </div>
                  <span className="text-xs text-zinc-400 tabular-nums w-12 text-right shrink-0">{info.score}</span>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Search models..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-zinc-900 border border-zinc-800 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500 w-56"
          />
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500"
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
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                selectedTier === t
                  ? `${TIER_STYLES[t].color}`
                  : "bg-zinc-900 text-zinc-400 border-zinc-800 hover:border-zinc-600"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Desktop table */}
      <div className="hidden md:block">
        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-800">
              <th className="py-3 pr-2 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider w-10">
                #
              </th>
              <th className="py-3 px-2 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">
                Model
              </th>
              <th className="py-3 px-2 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider w-16">
                Tier
              </th>
              <th className="py-3 px-2 text-right text-xs font-medium text-zinc-500 uppercase tracking-wider w-20">
                ELO
              </th>
              <th className="py-3 px-2 text-right text-xs font-medium text-zinc-500 uppercase tracking-wider w-24">
                Input/1M
              </th>
              <th className="py-3 px-2 text-right text-xs font-medium text-zinc-500 uppercase tracking-wider w-24">
                Output/1M
              </th>
              <th className="py-3 pl-2 text-right text-xs font-medium text-zinc-500 uppercase tracking-wider w-24">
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
                  className="border-b border-zinc-800/50 hover:bg-zinc-800/20 transition-colors group"
                >
                  <td className="py-3 pr-2 text-sm text-zinc-500 tabular-nums">
                    {i + 1}
                  </td>
                  <td className="py-3 px-2">
                    <Link
                      href={`/models/${model.slug}`}
                      className="flex items-center gap-2 group/link"
                    >
                      <ProviderIcon provider={model.provider} size={18} />
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-white group-hover/link:text-violet-400 transition-colors">
                          {model.name}
                        </span>
                        <span className="text-xs text-zinc-500">
                          {model.provider}
                        </span>
                      </div>
                    </Link>
                  </td>
                  <td className="py-3 px-2">
                    {tierStyle && (
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-xs font-bold ${tierStyle.color}`}
                      >
                        {tierStyle.label}
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-2 text-right text-sm text-zinc-300 tabular-nums font-medium">
                    {info.score}
                  </td>
                  <td className="py-3 px-2 text-right text-sm text-zinc-400 tabular-nums">
                    {formatPrice(model.input_price)}
                  </td>
                  <td className="py-3 px-2 text-right text-sm text-zinc-400 tabular-nums">
                    {formatPrice(model.output_price)}
                  </td>
                  <td className="py-3 pl-2 text-right">
                    <a
                      href={`/go/${model.slug}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-block text-xs bg-violet-600 hover:bg-violet-500 text-white px-3 py-1.5 rounded-lg transition-colors font-medium"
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

      {/* Mobile: stacked cards */}
      <div className="md:hidden space-y-2">
        {filtered.map(({ model, info }, i) => {
          const tierStyle = TIER_STYLES[info.tier]
          return (
            <Link
              key={model.slug}
              href={`/models/${model.slug}`}
              className="flex items-center gap-3 bg-zinc-900/50 border border-zinc-800 rounded-lg p-4 hover:border-zinc-600 transition-colors"
            >
              <span className="text-xs text-zinc-500 tabular-nums w-6 shrink-0">
                {i + 1}
              </span>
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <ProviderIcon provider={model.provider} size={16} />
                  <div>
                    <div className="text-sm font-medium text-white truncate">
                      {model.name}
                    </div>
                    <div className="text-xs text-zinc-500 truncate">
                      {model.provider}
                    </div>
                  </div>
                </div>
              {tierStyle && (
                <span
                  className={`shrink-0 px-2 py-0.5 rounded text-xs font-bold ${tierStyle.color}`}
                >
                  {tierStyle.label}
                </span>
              )}
              <span className="shrink-0 text-xs text-zinc-400 tabular-nums font-medium">
                {info.score}
              </span>
              <a
                href={`/go/${model.slug}`}
                onClick={(e) => e.stopPropagation()}
                className="shrink-0 text-xs bg-violet-600 hover:bg-violet-500 text-white px-3 py-1.5 rounded-lg transition-colors font-medium"
              >
                Use
              </a>
            </Link>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <p className="text-zinc-600 text-center py-12">
          No models match your search.
        </p>
      )}
    </div>
  )
}
