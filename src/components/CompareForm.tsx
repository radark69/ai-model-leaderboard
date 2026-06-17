"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import type { Model } from "@/lib/types"
import { CATEGORIES } from "@/lib/types"
import ProviderIcon from "@/components/ProviderIcon"

export default function CompareForm({ models }: { models: Model[] }) {
  const [slugA, setSlugA] = useState("")
  const [slugB, setSlugB] = useState("")

  const a = useMemo(() => models.find((m) => m.slug === slugA), [models, slugA])
  const b = useMemo(() => models.find((m) => m.slug === slugB), [models, slugB])

  const TIER_COLORS: Record<string, string> = {
    S: "bg-violet-600",
    A: "bg-blue-600",
    B: "bg-emerald-600",
    C: "bg-yellow-600",
    D: "bg-red-600",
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
      <div className="flex items-center gap-2 text-sm text-zinc-500 mb-6">
        <Link href="/" className="hover:text-zinc-300 transition-colors">
          Home
        </Link>
        <span className="text-zinc-700">/</span>
        <span className="text-zinc-300">Compare</span>
      </div>

      <h1 className="text-3xl font-bold text-white mb-2">Compare Models</h1>
      <p className="text-zinc-400 mb-8">
        Select two models to compare side by side.
      </p>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div>
          <label className="block text-xs text-zinc-500 mb-1.5 uppercase tracking-wider">
            Model A
          </label>
          <select
            value={slugA}
            onChange={(e) => setSlugA(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-violet-500"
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
          <label className="block text-xs text-zinc-500 mb-1.5 uppercase tracking-wider">
            Model B
          </label>
          <select
            value={slugB}
            onChange={(e) => setSlugB(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-violet-500"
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
          <div className="grid grid-cols-[1fr_1fr_1fr] gap-4 mb-6">
            <div />
            <div className="bg-zinc-900/50 rounded-lg border border-zinc-800 p-4 text-center">
              <Link
                href={`/models/${a.slug}`}
                className="text-white font-semibold hover:text-violet-400"
              >
                {a.name}
              </Link>
              <p className="flex items-center justify-center gap-1 text-xs text-zinc-500 mt-1">
                <ProviderIcon provider={a.provider} size={14} />
                {a.provider}
              </p>
            </div>
            <div className="bg-zinc-900/50 rounded-lg border border-zinc-800 p-4 text-center">
              <Link
                href={`/models/${b.slug}`}
                className="text-white font-semibold hover:text-violet-400"
              >
                {b.name}
              </Link>
              <p className="flex items-center justify-center gap-1 text-xs text-zinc-500 mt-1">
                <ProviderIcon provider={b.provider} size={14} />
                {b.provider}
              </p>
            </div>
          </div>

          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-800 text-left">
                <th className="py-3 pr-4 text-sm font-medium text-zinc-500 w-32">
                  Category
                </th>
                <th className="py-3 px-4 text-sm font-medium text-zinc-500 text-right">
                  {a.name}
                </th>
                <th className="py-3 px-4 text-sm font-medium text-zinc-500 text-right">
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
                    className="border-b border-zinc-800/50 hover:bg-zinc-800/10 transition-colors"
                  >
                    <td className="py-3 pr-4 text-sm text-zinc-500">
                      <Link
                        href={`/tier/${cat.id}`}
                        className="hover:text-zinc-300"
                      >
                        {cat.label}
                      </Link>
                    </td>
                    <td className={`py-3 px-4 text-right ${winner === "a" ? "bg-emerald-900/20" : ""}`}>
                      {infoA ? (
                        <div className="flex flex-col items-end gap-0.5">
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded text-xs font-bold text-white ${
                              TIER_COLORS[infoA.tier] ?? "bg-zinc-700"
                            }`}
                          >
                            {infoA.tier}
                          </span>
                          <span className="text-xs text-zinc-400 tabular-nums">
                            {infoA.score} ELO
                          </span>
                          {winner === "a" && (
                            <span className="text-[10px] text-emerald-400 font-medium">
                              Winner
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="text-xs text-zinc-600">
                          &mdash;
                        </span>
                      )}
                    </td>
                    <td className={`py-3 px-4 text-right ${winner === "b" ? "bg-emerald-900/20" : ""}`}>
                      {infoB ? (
                        <div className="flex flex-col items-end gap-0.5">
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded text-xs font-bold text-white ${
                              TIER_COLORS[infoB.tier] ?? "bg-zinc-700"
                            }`}
                          >
                            {infoB.tier}
                          </span>
                          <span className="text-xs text-zinc-400 tabular-nums">
                            {infoB.score} ELO
                          </span>
                          {winner === "b" && (
                            <span className="text-[10px] text-emerald-400 font-medium">
                              Winner
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="text-xs text-zinc-600">
                          &mdash;
                        </span>
                      )}
                    </td>
                  </tr>
                )
              })}

              <tr>
                <td className="py-3 pr-4 text-sm text-zinc-500">Use</td>
                <td className="py-3 px-4 text-right">
                  <a
                    href={`/go/${a.slug}`}
                    className="inline-block text-xs bg-violet-600 hover:bg-violet-500 text-white px-4 py-1.5 rounded-lg transition-colors"
                  >
                    Use &rarr;
                  </a>
                </td>
                <td className="py-3 px-4 text-right">
                  <a
                    href={`/go/${b.slug}`}
                    className="inline-block text-xs bg-violet-600 hover:bg-violet-500 text-white px-4 py-1.5 rounded-lg transition-colors"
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
        <p className="text-zinc-600 text-center py-12">
          Select two models above to compare their tier rankings.
        </p>
      )}
    </div>
  )
}
