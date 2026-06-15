"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import type { Model } from "@/lib/models"

type SortField = keyof Model
type SortDir = "asc" | "desc"

export default function LeaderboardTable({ models }: { models: Model[] }) {
  const [sortField, setSortField] = useState<SortField>("context_window")
  const [sortDir, setSortDir] = useState<SortDir>("desc")
  const [search, setSearch] = useState("")
  const [providerFilter, setProviderFilter] = useState("")
  const [licenseFilter, setLicenseFilter] = useState("")

  const providers = useMemo(
    () => Array.from(new Set(models.map((m) => m.provider))).sort(),
    [models],
  )

  const filtered = useMemo(() => {
    let result = [...models]
    if (search) {
      const q = search.toLowerCase()
      result = result.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.slug.toLowerCase().includes(q),
      )
    }
    if (providerFilter) result = result.filter((m) => m.provider === providerFilter)
    if (licenseFilter) result = result.filter((m) => m.license === licenseFilter)

    result.sort((a, b) => {
      const av = a[sortField]
      const bv = b[sortField]
      if (typeof av === "string" && typeof bv === "string") {
        return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av)
      }
      if (typeof av === "number" && typeof bv === "number") {
        return sortDir === "asc" ? av - bv : bv - av
      }
      return 0
    })
    return result
  }, [models, search, providerFilter, licenseFilter, sortField, sortDir])

  function toggleSort(field: SortField) {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"))
    } else {
      setSortField(field)
      setSortDir("desc")
    }
  }

  function sortArrow(field: SortField) {
    if (sortField !== field) return ""
    return sortDir === "asc" ? " \u2191" : " \u2193"
  }

  function formatPrice(n: number) {
    if (n === 0) return "\u2014"
    if (n < 0.01) return `$${n.toFixed(4)}`
    return `$${n.toFixed(2)}`
  }

  function formatContext(n: number) {
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
    if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`
    return String(n)
  }

  function licenseBadge(license: string) {
    if (license === "open")
      return (
        <span className="px-2 py-0.5 rounded text-xs font-medium bg-green-900/50 text-green-400">
          open
        </span>
      )
    if (license === "closed")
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

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">
          AI Model Leaderboard
        </h1>
        <p className="text-zinc-400">
          Compare AI models by pricing, context window, provider, and license.
        </p>
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        <input
          type="text"
          placeholder="Search models..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-[#18181b] border border-zinc-800 rounded-lg px-4 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500 w-64"
        />
        <select
          value={providerFilter}
          onChange={(e) => setProviderFilter(e.target.value)}
          className="bg-[#18181b] border border-zinc-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
        >
          <option value="">All Providers</option>
          {providers.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        <select
          value={licenseFilter}
          onChange={(e) => setLicenseFilter(e.target.value)}
          className="bg-[#18181b] border border-zinc-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
        >
          <option value="">All Licenses</option>
          <option value="open">Open</option>
          <option value="closed">Closed</option>
        </select>
      </div>

      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-800 text-left">
              <th className="py-3 px-4 text-sm font-medium text-zinc-400 w-16">
                #
              </th>
              <th
                className="py-3 px-4 text-sm font-medium text-zinc-400 cursor-pointer hover:text-white"
                onClick={() => toggleSort("name")}
              >
                Model{sortArrow("name")}
              </th>
              <th
                className="py-3 px-4 text-sm font-medium text-zinc-400 cursor-pointer hover:text-white"
                onClick={() => toggleSort("provider")}
              >
                Provider{sortArrow("provider")}
              </th>
              <th
                className="py-3 px-4 text-sm font-medium text-zinc-400 text-right cursor-pointer hover:text-white"
                onClick={() => toggleSort("context_window")}
              >
                Context{sortArrow("context_window")}
              </th>
              <th
                className="py-3 px-4 text-sm font-medium text-zinc-400 text-right cursor-pointer hover:text-white"
                onClick={() => toggleSort("input_price")}
              >
                Input $/M{sortArrow("input_price")}
              </th>
              <th
                className="py-3 px-4 text-sm font-medium text-zinc-400 text-right cursor-pointer hover:text-white"
                onClick={() => toggleSort("output_price")}
              >
                Output $/M{sortArrow("output_price")}
              </th>
              <th
                className="py-3 px-4 text-sm font-medium text-zinc-400 cursor-pointer hover:text-white"
                onClick={() => toggleSort("license")}
              >
                License{sortArrow("license")}
              </th>
              <th className="py-3 px-4 w-24" />
            </tr>
          </thead>
          <tbody>
            {filtered.map((model, i) => (
              <tr
                key={model.slug}
                className="border-b border-zinc-800/50 hover:bg-zinc-800/20 transition-colors"
              >
                <td className="py-3 px-4 text-sm text-zinc-500">{i + 1}</td>
                <td className="py-3 px-4">
                  <Link
                    href={`/models/${model.slug}`}
                    className="text-white hover:text-indigo-400 transition-colors font-medium"
                  >
                    {model.name}
                  </Link>
                </td>
                <td className="py-3 px-4 text-sm text-zinc-300">
                  {model.provider}
                </td>
                <td className="py-3 px-4 text-sm text-right text-zinc-300">
                  {formatContext(model.context_window)}
                </td>
                <td className="py-3 px-4 text-sm text-right text-zinc-300">
                  {formatPrice(model.input_price)}
                </td>
                <td className="py-3 px-4 text-sm text-right text-zinc-300">
                  {formatPrice(model.output_price)}
                </td>
                <td className="py-3 px-4 text-sm">
                  {licenseBadge(model.license)}
                </td>
                <td className="py-3 px-4">
                  <a
                    href={`/go/${model.slug}`}
                    className="inline-block text-xs bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-lg transition-colors"
                  >
                    Use &rarr;
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="md:hidden space-y-3">
        {filtered.map((model, i) => (
          <div
            key={model.slug}
            className="bg-[#18181b] rounded-lg p-4 border border-zinc-800"
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <Link
                  href={`/models/${model.slug}`}
                  className="text-white font-medium hover:text-indigo-400"
                >
                  {model.name}
                </Link>
                <p className="text-xs text-zinc-500 mt-0.5">{model.provider}</p>
              </div>
              <span className="text-xs text-zinc-600">#{i + 1}</span>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm mb-3">
              <div>
                <span className="text-zinc-500">Context:</span>{" "}
                <span className="text-zinc-300">
                  {formatContext(model.context_window)}
                </span>
              </div>
              <div>
                <span className="text-zinc-500">Input:</span>{" "}
                <span className="text-zinc-300">
                  {formatPrice(model.input_price)}
                </span>
              </div>
              <div>
                <span className="text-zinc-500">Output:</span>{" "}
                <span className="text-zinc-300">
                  {formatPrice(model.output_price)}
                </span>
              </div>
              <div>
                <span className="text-zinc-500">License:</span>{" "}
                {licenseBadge(model.license)}
              </div>
            </div>
            <a
              href={`/go/${model.slug}`}
              className="block text-center bg-indigo-600 hover:bg-indigo-500 text-white text-sm py-2 rounded-lg transition-colors"
            >
              Use this model &rarr;
            </a>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-zinc-600 text-center py-12">No models match your filters.</p>
      )}
    </div>
  )
}
