"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import type { Model, TierInfo } from "@/lib/types"

const TIER_COLORS: Record<string, { bg: string; text: string; bar: string; border: string }> = {
  S: { bg: "bg-indigo-600", text: "text-indigo-300", bar: "bg-indigo-500", border: "border-indigo-500/30" },
  A: { bg: "bg-blue-600", text: "text-blue-300", bar: "bg-blue-500", border: "border-blue-500/30" },
  B: { bg: "bg-emerald-600", text: "text-emerald-300", bar: "bg-emerald-500", border: "border-emerald-500/30" },
  C: { bg: "bg-amber-600", text: "text-amber-300", bar: "bg-amber-500", border: "border-amber-500/30" },
  D: { bg: "bg-red-600", text: "text-red-300", bar: "bg-red-500", border: "border-red-500/30" },
}

const TIER_ORDER = ["S", "A", "B", "C", "D"]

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

  const grouped = useMemo(() => {
    const groups: Record<string, typeof models> = {}
    for (const t of TIER_ORDER) groups[t] = []
    for (const m of filtered) {
      if (groups[m.info.tier]) groups[m.info.tier].push(m)
    }
    return groups
  }, [filtered])

  const maxScore = useMemo(
    () => Math.max(...models.map((m) => m.info.score), 1000),
    [models],
  )

  function eloBar(score: number) {
    const pct = Math.max((score / maxScore) * 100, 5)
    return `${pct.toFixed(0)}%`
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <Link
          href="/"
          className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
        >
          &larr; Back
        </Link>
        <h1 className="text-3xl font-bold text-white mt-2 mb-1">
          {categoryLabel}
        </h1>
        <p className="text-zinc-400 text-sm">
          Arena AI ELO rankings — S (top 5%), A (top 20%), B (top 50%), C (top 80%), D (bottom 20%)
        </p>
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        <input
          type="text"
          placeholder="Search models..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-[#18181b] border border-zinc-800 rounded-lg px-4 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500 w-56"
        />
        {TIER_ORDER.map((t) => (
          <button
            key={t}
            onClick={() => setSelectedTier(selectedTier === t ? "" : t)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
              selectedTier === t
                ? `${TIER_COLORS[t].bg} text-white border-transparent`
                : "bg-[#18181b] text-zinc-400 border-zinc-800 hover:border-zinc-600"
            }`}
          >
            Tier {t}
          </button>
        ))}
      </div>

      {/* Desktop: columns */}
      <div className="hidden md:flex gap-4 items-stretch">
        {TIER_ORDER.map((tier) => {
          const items = grouped[tier]
          const colors = TIER_COLORS[tier]
          if (!items || items.length === 0) return null

          return (
            <div
              key={tier}
              className={`flex-1 flex flex-col rounded-xl border overflow-hidden ${colors.border}`}
            >
              <div className={`${colors.bg} px-4 py-4 text-center`}>
                <div className="text-3xl font-black text-white tracking-wide">
                  {tier}
                </div>
                <div className="text-xs text-white/70 mt-1">
                  {items.length} model{items.length > 1 ? "s" : ""}
                </div>
              </div>
              <div className="flex-1 p-3 space-y-2 bg-zinc-900/50">
                {items.map(({ model, info }) => {
                  const pct = eloBar(info.score)
                  return (
                    <Link
                      key={model.slug}
                      href={`/models/${model.slug}`}
                      className="block bg-zinc-800/60 rounded-lg p-3 border border-zinc-700/30 hover:border-zinc-600/50 hover:bg-zinc-800 transition-all group"
                    >
                      <div className="text-sm font-semibold text-white leading-tight group-hover:text-indigo-300 transition-colors">
                        {model.name}
                      </div>
                      <div className="text-[11px] text-zinc-500 mt-0.5">
                        {model.provider}
                      </div>
                      <div className="mt-2.5 flex items-center gap-2">
                        <div className="flex-1 h-1.5 rounded-full bg-zinc-700/50 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${colors.bar} transition-all`}
                            style={{ width: pct }}
                          />
                        </div>
                        <span className="text-[11px] font-medium text-zinc-400 tabular-nums shrink-0">
                          {info.score}
                        </span>
                      </div>
                      <div className="mt-2 text-right opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-[10px] text-indigo-400 font-medium">
                          Details &rarr;
                        </span>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>

      {/* Mobile: stacked rows */}
      <div className="md:hidden space-y-4">
        {TIER_ORDER.map((tier) => {
          const items = grouped[tier]
          const colors = TIER_COLORS[tier]
          if (!items || items.length === 0) return null

          return (
            <div key={tier} className={`rounded-xl border overflow-hidden ${colors.border}`}>
              <div className={`${colors.bg} px-4 py-3 flex items-center justify-between`}>
                <span className="text-xl font-black text-white">Tier {tier}</span>
                <span className="text-xs text-white/70">
                  {items.length} model{items.length > 1 ? "s" : ""}
                </span>
              </div>
              <div className="divide-y divide-zinc-800/50 bg-zinc-900/50">
                {items.map(({ model, info }) => {
                  const pct = eloBar(info.score)
                  return (
                    <Link
                      key={model.slug}
                      href={`/models/${model.slug}`}
                      className="flex items-center justify-between px-4 py-3 hover:bg-zinc-800/50 transition-colors"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-medium text-white truncate">
                          {model.name}
                        </div>
                        <div className="text-[11px] text-zinc-500 mt-0.5">
                          {model.provider}
                        </div>
                        <div className="mt-1.5 flex items-center gap-2 max-w-32">
                          <div className="flex-1 h-1 rounded-full bg-zinc-700/50 overflow-hidden">
                            <div
                              className={`h-full rounded-full ${colors.bar}`}
                              style={{ width: eloBar(info.score) }}
                            />
                          </div>
                          <span className="text-[10px] text-zinc-400 tabular-nums">
                            {info.score}
                          </span>
                        </div>
                      </div>
                      <a
                        href={`/go/${model.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        className="shrink-0 text-xs bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-lg transition-colors ml-3"
                      >
                        Use &rarr;
                      </a>
                    </Link>
                  )
                })}
              </div>
            </div>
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
