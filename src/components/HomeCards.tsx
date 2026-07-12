"use client"

import Link from "next/link"
import ProviderIcon from "@/components/ProviderIcon"

interface HomeCardsProps {
  topModels: { slug: string; name: string; provider: string; score: number; rank: number }[]
  topLabs: { provider: string; count: number }[]
  categoryLeaders: { id: string; label: string; slug: string; name: string; provider: string; tier: string; score: number }[]
  bestValue: { slug: string; name: string; provider: string; rank: number; tier: string; price: number }[]
  maxScore: number
  maxCount: number
  totalModels: number
}

const TIER_COLORS: Record<string, string> = {
  S: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  A: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  B: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  C: "bg-zinc-500/20 text-zinc-300 border-zinc-500/30",
  D: "bg-zinc-600/20 text-zinc-400 border-zinc-600/30",
}

function tierColor(t: string): string {
  return TIER_COLORS[t] || "bg-zinc-500/20 text-zinc-300 border-zinc-500/30"
}

export default function HomeCards({ topModels, topLabs, categoryLeaders, bestValue, maxScore, maxCount, totalModels }: HomeCardsProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Top Models — overall by general ELO */}
        <div className="bg-brand-surface border border-brand-hairline rounded-card p-6 relative overflow-hidden">
          <div className="orb orb-terracotta" style={{ width: 250, height: 250, top: -80, right: -60 }} />
          <div className="relative z-10">
            <h2 className="text-xl font-bold text-brand-ink">Top Models</h2>
            <p className="text-brand-ink-muted text-sm mb-4">
              Highest overall ELO scores (general category)
            </p>
            <div className="space-y-3">
              {topModels.map((model) => (
                <Link href={`/models/${model.slug}`} key={model.slug} className="flex items-center gap-3 group">
                  <span className="text-brand-ink-subtle text-sm w-6 font-medium tabular-nums">#{model.rank}</span>
                  <span className="flex items-center gap-2 flex-1 min-w-0">
                    <ProviderIcon provider={model.provider} size={18} />
                    <span className="text-brand-ink text-sm truncate font-medium group-hover:text-terracotta transition-colors">
                      {model.name}
                    </span>
                  </span>
                  <div className="w-24 h-1.5 bg-brand-surface-elevated rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full shimmer-bar"
                      style={{
                        width: `${(model.score / maxScore) * 100}%`,
                        background: "linear-gradient(90deg, #cc785c, #e8a55a)",
                        backgroundSize: "200% 100%",
                      }}
                    />
                  </div>
                  <span className="text-brand-ink-muted text-xs tabular-nums font-medium">{model.score}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Best by Category — the current #1 in each category, links to tier lists */}
        <div className="bg-brand-surface border border-brand-hairline rounded-card p-6 relative overflow-hidden">
          <div className="orb orb-amber" style={{ width: 250, height: 250, top: -80, left: -60 }} />
          <div className="relative z-10">
            <h2 className="text-xl font-bold text-brand-ink">Best AI by Category</h2>
            <p className="text-brand-ink-muted text-sm mb-4">
              The current #1 model in each category
            </p>
            <div className="space-y-3">
              {categoryLeaders.map((c) => (
                <Link href={`/tier/${c.id}`} key={c.id} className="flex items-center gap-3 group">
                  <span className="w-24 shrink-0 text-brand-ink-subtle text-[11px] uppercase tracking-wide truncate">
                    {c.label}
                  </span>
                  <span className="flex items-center gap-2 flex-1 min-w-0">
                    <ProviderIcon provider={c.provider} size={16} />
                    <span className="text-brand-ink text-sm truncate font-medium group-hover:text-terracotta transition-colors">
                      {c.name}
                    </span>
                  </span>
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold border ${tierColor(c.tier)}`}>
                    {c.tier}
                  </span>
                  <span className="text-brand-ink-muted text-xs tabular-nums w-10 text-right">{c.score}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Top Labs — providers with the most models tracked */}
        <div className="bg-brand-surface border border-brand-hairline rounded-card p-6 relative overflow-hidden">
          <div className="orb orb-lavender" style={{ width: 200, height: 200, bottom: -60, right: -40 }} />
          <div className="relative z-10">
            <h2 className="text-xl font-bold text-brand-ink">Top Labs</h2>
            <p className="text-brand-ink-muted text-sm mb-4">
              Providers with the most models tracked
            </p>
            <div className="space-y-3">
              {topLabs.map((lab) => {
                const pct = ((lab.count / totalModels) * 100).toFixed(1)
                return (
                  <div key={lab.provider} className="flex items-center gap-3">
                    <span className="flex items-center gap-2 w-24 shrink-0">
                      <ProviderIcon provider={lab.provider} size={16} />
                      <span className="text-brand-ink-subtle text-sm truncate capitalize">
                        {lab.provider}
                      </span>
                    </span>
                    <div className="flex-1 h-1.5 bg-brand-surface-elevated rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full shimmer-bar"
                        style={{
                          width: `${(lab.count / maxCount) * 100}%`,
                          background: "linear-gradient(90deg, #5db8a6, #34d399)",
                          backgroundSize: "200% 100%",
                        }}
                      />
                    </div>
                    <span className="text-brand-ink-muted text-xs tabular-nums" title={`${lab.count} models`}>{pct}%</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Best Value — top-tier (S/A) models with the lowest input price */}
        <div className="bg-brand-surface border border-brand-hairline rounded-card p-6 relative overflow-hidden">
          <div className="orb orb-terracotta" style={{ width: 200, height: 200, bottom: -60, left: -40, opacity: 0.06 }} />
          <div className="relative z-10">
            <h2 className="text-xl font-bold text-brand-ink">Best Value</h2>
            <p className="text-brand-ink-muted text-sm mb-4">
              S &amp; A tier models with the lowest input price ($/M tokens)
            </p>
            {bestValue.length > 0 ? (
              <div className="space-y-3">
                {bestValue.map((model) => (
                  <Link href={`/models/${model.slug}`} key={model.slug} className="flex items-center gap-3 group">
                    <span className="text-brand-ink-subtle text-sm w-6 font-medium tabular-nums">#{model.rank}</span>
                    <span className="flex items-center gap-2 flex-1 min-w-0">
                      <ProviderIcon provider={model.provider} size={18} />
                      <span className="text-brand-ink text-sm truncate font-medium group-hover:text-terracotta transition-colors">
                        {model.name}
                      </span>
                    </span>
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold border ${tierColor(model.tier)}`}>
                      {model.tier}
                    </span>
                    <span className="text-brand-ink-muted text-xs tabular-nums w-14 text-right">
                      ${model.price < 1 ? model.price.toFixed(2) : model.price.toFixed(1)}/M
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-brand-ink-subtle text-sm">No priced top-tier models available.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
