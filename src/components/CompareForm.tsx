"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import type { Model } from "@/lib/types"
import { CATEGORIES } from "@/lib/types"

export default function CompareForm({ models }: { models: Model[] }) {
  const [slugA, setSlugA] = useState("")
  const [slugB, setSlugB] = useState("")

  const a = useMemo(() => models.find((m) => m.slug === slugA), [models, slugA])
  const b = useMemo(() => models.find((m) => m.slug === slugB), [models, slugB])

  const TIER_COLORS: Record<string, string> = {
    S: "bg-indigo-600",
    A: "bg-blue-600",
    B: "bg-emerald-600",
    C: "bg-yellow-600",
    D: "bg-red-600",
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Link
        href="/"
        className="text-sm text-zinc-500 hover:text-zinc-300 mb-6 inline-block transition-colors"
      >
        &larr; Back
      </Link>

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
            className="w-full bg-[#18181b] border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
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
            className="w-full bg-[#18181b] border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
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
            <div className="bg-[#18181b] rounded-lg border border-zinc-800 p-4 text-center">
              <Link
                href={`/models/${a.slug}`}
                className="text-white font-semibold hover:text-indigo-400"
              >
                {a.name}
              </Link>
              <p className="text-xs text-zinc-500 mt-1">{a.provider}</p>
            </div>
            <div className="bg-[#18181b] rounded-lg border border-zinc-800 p-4 text-center">
              <Link
                href={`/models/${b.slug}`}
                className="text-white font-semibold hover:text-indigo-400"
              >
                {b.name}
              </Link>
              <p className="text-xs text-zinc-500 mt-1">{b.provider}</p>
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
                    <td className="py-3 px-4 text-right">
                      {infoA ? (
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded text-xs font-bold text-white ${
                            TIER_COLORS[infoA.tier] ?? "bg-zinc-700"
                          }`}
                        >
                          {infoA.tier} ({infoA.score} ELO)
                        </span>
                      ) : (
                        <span className="text-xs text-zinc-600">
                          &mdash;
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right">
                      {infoB ? (
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded text-xs font-bold text-white ${
                            TIER_COLORS[infoB.tier] ?? "bg-zinc-700"
                          }`}
                        >
                          {infoB.tier} ({infoB.score} ELO)
                        </span>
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
                    className="inline-block text-xs bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-1.5 rounded-lg transition-colors"
                  >
                    Use &rarr;
                  </a>
                </td>
                <td className="py-3 px-4 text-right">
                  <a
                    href={`/go/${b.slug}`}
                    className="inline-block text-xs bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-1.5 rounded-lg transition-colors"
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
