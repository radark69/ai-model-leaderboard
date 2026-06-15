"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import type { Model, TierInfo } from "@/lib/types"

const TIER_HEADER: Record<string, string> = {
  S: "bg-indigo-600",
  A: "bg-blue-600",
  B: "bg-emerald-600",
  C: "bg-yellow-600",
  D: "bg-red-600",
}

const TIER_BORDER: Record<string, string> = {
  S: "border-indigo-500/40",
  A: "border-blue-500/40",
  B: "border-emerald-500/40",
  C: "border-yellow-500/40",
  D: "border-red-500/40",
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
  const [tierFilter, setTierFilter] = useState("")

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
    if (tierFilter) {
      result = result.filter((m) => m.info.tier === tierFilter)
    }
    return result
  }, [models, search, tierFilter])

  const grouped = useMemo(() => {
    const groups: Record<string, typeof models> = {}
    for (const t of TIER_ORDER) groups[t] = []
    for (const m of filtered) {
      const tier = m.info.tier
      if (groups[tier]) groups[tier].push(m)
    }
    return groups
  }, [filtered])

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
          Tier ranking based on Arena AI ELO scores. S = top 5%, A = top 20%,
          B = top 50%, C = top 80%, D = bottom 20%.
        </p>
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        <input
          type="text"
          placeholder="Search models..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-[#18181b] border border-zinc-800 rounded-lg px-4 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500 w-56"
        />
        <select
          value={tierFilter}
          onChange={(e) => setTierFilter(e.target.value)}
          className="bg-[#18181b] border border-zinc-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
        >
          <option value="">All Tiers</option>
          {TIER_ORDER.map((t) => (
            <option key={t} value={t}>
              Tier {t}
            </option>
          ))}
        </select>
      </div>

      {/* Desktop: columns */}
      <div className="hidden md:flex gap-3 items-start">
        {TIER_ORDER.map((tier) => {
          const items = grouped[tier]
          if (!items || items.length === 0) return null

          return (
            <div
              key={tier}
              className={`flex-1 rounded-lg border overflow-hidden ${TIER_BORDER[tier]}`}
            >
              <div
                className={`${TIER_HEADER[tier]} px-3 py-2.5 text-center`}
              >
                <div className="text-xl font-bold text-white">{tier}</div>
                <div className="text-[11px] text-white/70">
                  {items.length} model{items.length > 1 ? "s" : ""}
                </div>
              </div>
              <div className="p-2 space-y-1.5 bg-[#18181b]">
                {items.map(({ model, info }) => (
                  <div
                    key={model.slug}
                    className="bg-zinc-800/50 rounded-lg p-2.5 hover:bg-zinc-800 transition-colors"
                  >
                    <Link
                      href={`/models/${model.slug}`}
                      className="text-sm text-white hover:text-indigo-400 transition-colors font-medium truncate block"
                    >
                      {model.name}
                    </Link>
                    <div className="text-[10px] text-zinc-500 mt-0.5 truncate">
                      {model.provider}
                    </div>
                    <div className="flex items-center justify-between mt-1.5">
                      <span className="text-[10px] text-zinc-400">
                        {info.score} ELO
                      </span>
                      <a
                        href={`/go/${model.slug}`}
                        className="text-[10px] bg-indigo-600 hover:bg-indigo-500 text-white px-2 py-1 rounded transition-colors"
                      >
                        Use &rarr;
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {/* Mobile: stacked rows */}
      <div className="md:hidden">
        {TIER_ORDER.map((tier) => {
          const items = grouped[tier]
          if (!items || items.length === 0) return null

          return (
            <div
              key={tier}
              className={`rounded-lg border-2 mb-4 overflow-hidden ${TIER_BORDER[tier]}`}
            >
              <div
                className={`${TIER_HEADER[tier]} px-4 py-2 flex items-center justify-between`}
              >
                <span className="text-lg font-bold text-white">
                  Tier {tier}
                </span>
                <span className="text-xs text-white/70">
                  {items.length} model{items.length > 1 ? "s" : ""}
                </span>
              </div>

              {items.map(({ model, info }) => (
                <div
                  key={model.slug}
                  className="flex items-center justify-between px-4 py-3 border-t border-white/5 hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-xs text-zinc-500 w-6 shrink-0">
                      #{info.rank}
                    </span>
                    <div className="min-w-0">
                      <Link
                        href={`/models/${model.slug}`}
                        className="text-sm text-white hover:text-indigo-400 transition-colors font-medium truncate block"
                      >
                        {model.name}
                      </Link>
                      <span className="text-[11px] text-zinc-500">
                        {model.provider}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs text-zinc-400">
                      {info.score} ELO
                    </span>
                    <a
                      href={`/go/${model.slug}`}
                      className="text-xs bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-lg transition-colors"
                    >
                      Use &rarr;
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <p className="text-zinc-600 text-center py-12">
          No models match your filters.
        </p>
      )}
    </div>
  )
}
