"use client"

import Link from "next/link"
import ProviderIcon from "@/components/ProviderIcon"
import { Card } from "@/components/ui/card"
import { Badge, tierVariant } from "@/components/ui/badge"
import { shortName } from "@/lib/utils"

interface HomeCardsProps {
  topModels: { slug: string; name: string; provider: string; score: number; rank: number }[]
  topLabs: { provider: string; count: number }[]
  categoryLeaders: { id: string; label: string; slug: string; name: string; provider: string; tier: string; score: number }[]
  bestValue: { slug: string; name: string; provider: string; rank: number; tier: string; price: number }[]
  maxScore: number
  maxCount: number
  totalModels: number
}

export default function HomeCards({ topModels, topLabs, categoryLeaders, bestValue, maxScore, maxCount, totalModels }: HomeCardsProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      {/* Row 1: the two long ranked lists (equal height) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Top Models */}
        <Card className="p-6">
          <div className="orb orb-terracotta" style={{ width: 250, height: 250, top: -80, right: -60 }} />
          <div className="relative z-10">
            <h2 className="text-xl font-bold text-brand-ink">Top Models</h2>
            <p className="text-brand-ink-muted text-sm mb-4">Highest overall ELO scores (general category)</p>
            <div className="space-y-3">
              {topModels.map((model) => (
                <Link href={`/models/${model.slug}`} key={model.slug} className="flex items-center gap-3 group">
                  <span className="text-brand-ink-subtle text-sm w-6 font-medium tabular-nums">#{model.rank}</span>
                  <span className="flex items-center gap-2 flex-1 min-w-0">
                    <ProviderIcon provider={model.provider} size={18} />
                    <span className="text-brand-ink text-sm truncate font-medium group-hover:text-terracotta transition-colors">
                      {shortName(model.name)}
                    </span>
                  </span>
                  <div className="w-20 sm:w-24 h-1.5 bg-brand-surface-elevated rounded-full overflow-hidden">
                    <div className="h-full rounded-full shimmer-bar" style={{ width: `${(model.score / maxScore) * 100}%`, background: "linear-gradient(90deg, #cc785c, #e8a55a)", backgroundSize: "200% 100%" }} />
                  </div>
                  <span className="text-brand-ink-muted text-xs tabular-nums font-medium w-10 text-right">{model.score}</span>
                </Link>
              ))}
            </div>
          </div>
        </Card>

        {/* Top Labs */}
        <Card className="p-6">
          <div className="orb orb-lavender" style={{ width: 220, height: 220, top: -70, left: -50 }} />
          <div className="relative z-10">
            <h2 className="text-xl font-bold text-brand-ink">Top Labs</h2>
            <p className="text-brand-ink-muted text-sm mb-4">Providers with the most models tracked</p>
            <div className="space-y-3">
              {topLabs.map((lab) => {
                const pct = ((lab.count / totalModels) * 100).toFixed(1)
                return (
                  <div key={lab.provider} className="flex items-center gap-3">
                    <span className="flex items-center gap-2 w-24 shrink-0">
                      <ProviderIcon provider={lab.provider} size={16} />
                      <span className="text-brand-ink-subtle text-sm truncate capitalize">{lab.provider}</span>
                    </span>
                    <div className="flex-1 h-1.5 bg-brand-surface-elevated rounded-full overflow-hidden">
                      <div className="h-full rounded-full shimmer-bar" style={{ width: `${(lab.count / maxCount) * 100}%`, background: "linear-gradient(90deg, #8c7a6a, #a09d96)", backgroundSize: "200% 100%" }} />
                    </div>
                    <span className="text-brand-ink-muted text-xs tabular-nums w-12 text-right" title={`${lab.count} models`}>{pct}%</span>
                  </div>
                )
              })}
            </div>
          </div>
        </Card>
      </div>

      {/* Row 2: the two short highlight lists (equal height) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Best AI by Category */}
        <Card className="p-6">
          <div className="orb orb-amber" style={{ width: 220, height: 220, bottom: -70, right: -50 }} />
          <div className="relative z-10">
            <h2 className="text-xl font-bold text-brand-ink">Best AI by Category</h2>
            <p className="text-brand-ink-muted text-sm mb-4">The current #1 model in each category</p>
            <div className="space-y-2.5">
              {categoryLeaders.map((c) => (
                <Link href={`/tier/${c.id}`} key={c.id} className="flex items-center gap-3 group py-1">
                  <span className="w-20 sm:w-24 shrink-0 text-brand-ink-subtle text-[11px] uppercase tracking-wide truncate">{c.label}</span>
                  <span className="flex items-center gap-2 flex-1 min-w-0">
                    <ProviderIcon provider={c.provider} size={16} />
                    <span className="text-brand-ink text-sm truncate font-medium group-hover:text-terracotta transition-colors">{shortName(c.name)}</span>
                  </span>
                  <Badge variant={tierVariant(c.tier)} size="sm">{c.tier}</Badge>
                  <span className="text-brand-ink-muted text-xs tabular-nums w-10 text-right">{c.score}</span>
                </Link>
              ))}
            </div>
          </div>
        </Card>

        {/* Best Value */}
        <Card className="p-6">
          <div className="orb orb-terracotta" style={{ width: 200, height: 200, bottom: -60, left: -40, opacity: 0.06 }} />
          <div className="relative z-10">
            <h2 className="text-xl font-bold text-brand-ink">Best Value</h2>
            <p className="text-brand-ink-muted text-sm mb-4">S &amp; A tier models with the lowest input price ($/M tokens)</p>
            {bestValue.length > 0 ? (
              <div className="space-y-2.5">
                {bestValue.map((model) => (
                  <Link href={`/models/${model.slug}`} key={model.slug} className="flex items-center gap-3 group py-1">
                    <span className="text-brand-ink-subtle text-sm w-6 font-medium tabular-nums">#{model.rank}</span>
                    <span className="flex items-center gap-2 flex-1 min-w-0">
                      <ProviderIcon provider={model.provider} size={18} />
                      <span className="text-brand-ink text-sm truncate font-medium group-hover:text-terracotta transition-colors">{shortName(model.name)}</span>
                    </span>
                    <Badge variant={tierVariant(model.tier)} size="sm">{model.tier}</Badge>
                    <span className="text-brand-ink-muted text-xs tabular-nums w-16 text-right">${model.price < 1 ? model.price.toFixed(2) : model.price.toFixed(1)}/M</span>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-brand-ink-subtle text-sm">No priced top-tier models available.</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
