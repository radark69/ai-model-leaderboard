"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import type { Model } from "@/lib/models"

export default function CompareForm({ models }: { models: Model[] }) {
  const [slugA, setSlugA] = useState("")
  const [slugB, setSlugB] = useState("")

  const a = useMemo(() => models.find((m) => m.slug === slugA), [models, slugA])
  const b = useMemo(() => models.find((m) => m.slug === slugB), [models, slugB])

  function formatPrice(n: number) {
    if (n === 0) return "\u2014"
    if (n < 0.01) return `$${n.toFixed(4)}`
    return `$${n.toFixed(2)}`
  }

  function formatContext(n: number) {
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
    if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`
    return n.toLocaleString()
  }

  function badge(val: string) {
    if (val === "open")
      return (
        <span className="px-2 py-0.5 rounded text-xs font-medium bg-green-900/50 text-green-400">
          open
        </span>
      )
    if (val === "closed")
      return (
        <span className="px-2 py-0.5 rounded text-xs font-medium bg-red-900/50 text-red-400">
          closed
        </span>
      )
    return (
      <span className="px-2 py-0.5 rounded text-xs font-medium bg-zinc-800 text-zinc-400">
        unknown
      </span>
    )
  }

  function Row({
    label,
    valA,
    valB,
    better,
    format,
  }: {
    label: string
    valA: string | number
    valB: string | number
    better?: "lower" | "higher"
    format?: (v: number) => string
  }) {
    const na = typeof valA === "number"
    const nb = typeof valB === "number"
    let aClass = ""
    let bClass = ""
    if (better && na && nb && valA !== valB) {
      if (better === "lower") {
        aClass = valA < valB ? "text-green-400" : "text-red-400"
        bClass = valB < valA ? "text-green-400" : "text-red-400"
      } else {
        aClass = valA > valB ? "text-green-400" : "text-red-400"
        bClass = valB > valA ? "text-green-400" : "text-red-400"
      }
    }
    const displayA = na ? (format ? format(valA) : String(valA)) : valA
    const displayB = nb ? (format ? format(valB) : String(valB)) : valB
    return (
      <tr className="border-b border-zinc-800/50">
        <td className="py-3 pr-4 text-sm text-zinc-500 w-32">{label}</td>
        <td className={`py-3 px-4 text-sm text-right ${aClass || "text-zinc-300"}`}>
          {displayA}
        </td>
        <td className={`py-3 px-4 text-sm text-right ${bClass || "text-zinc-300"}`}>
          {displayB}
        </td>
      </tr>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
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
          <div className="grid grid-cols-[1fr_1fr_1fr] gap-4 mb-4">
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
            <tbody>
              <Row label="Context" valA={a.context_window} valB={b.context_window} better="higher" format={formatContext} />
              <Row label="Input $/M" valA={a.input_price} valB={b.input_price} better="lower" format={formatPrice} />
              <Row label="Output $/M" valA={a.output_price} valB={b.output_price} better="lower" format={formatPrice} />
              <tr className="border-b border-zinc-800/50">
                <td className="py-3 pr-4 text-sm text-zinc-500">License</td>
                <td className="py-3 px-4 text-sm text-right">{badge(a.license)}</td>
                <td className="py-3 px-4 text-sm text-right">{badge(b.license)}</td>
              </tr>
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
          Select two models above to compare them.
        </p>
      )}
    </div>
  )
}
