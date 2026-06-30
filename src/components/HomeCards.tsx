"use client"

import ProviderIcon from "@/components/ProviderIcon"

interface HomeCardsProps {
  topModels: { slug: string; name: string; provider: string; score: number; rank: number }[]
  topLabs: { provider: string; count: number }[]
  apps: { id: number; name: string; description: string; url?: string }[]
  maxScore: number
  maxCount: number
  totalModels: number
}

const LABEL_COLORS: Record<string, string> = {
  openai: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30 glow-emerald",
  anthropic: "bg-amber-500/20 text-amber-300 border-amber-500/30 glow-amber",
  qwen: "bg-teal-500/20 text-teal-300 border-teal-500/30 glow-teal",
  google: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  mistralai: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  "meta-llama": "bg-orange-500/20 text-orange-300 border-orange-500/30",
  deepseek: "bg-rose-500/20 text-rose-300 border-rose-500/30",
  nvidia: "bg-green-500/20 text-green-300 border-green-500/30",
}

function getProviderColor(provider: string): string {
  return LABEL_COLORS[provider.toLowerCase()] || "bg-terracotta/20 text-terracotta border-terracotta/30 glow-terracotta"
}

export default function HomeCards({ topModels, topLabs, apps, maxScore, maxCount, totalModels }: HomeCardsProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-brand-surface border border-brand-hairline rounded-card p-6 relative overflow-hidden">
          <div className="orb orb-terracotta" style={{ width: 250, height: 250, top: -80, right: -60 }} />
          <div className="relative z-10">
            <h2 className="text-xl font-bold text-brand-ink">Top Models</h2>
            <p className="text-brand-ink-muted text-sm mb-4">
              Highest ELO scores across all categories
            </p>
            <div className="space-y-3">
              {topModels.map((model) => (
                <div key={model.slug} className="flex items-center gap-3">
                  <span className="text-brand-ink-subtle text-sm w-6 font-medium tabular-nums">#{model.rank}</span>
                  <span className="flex items-center gap-2 flex-1 min-w-0">
                    <ProviderIcon provider={model.provider} size={18} />
                    <span className="text-brand-ink text-sm truncate font-medium">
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
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-brand-surface border border-brand-hairline rounded-card p-6 relative overflow-hidden">
          <div className="orb orb-amber" style={{ width: 250, height: 250, top: -80, left: -60 }} />
          <div className="relative z-10">
            <h2 className="text-xl font-bold text-brand-ink">Top Labs</h2>
            <p className="text-brand-ink-muted text-sm mb-4">
              Model count by provider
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
                    <span className="text-brand-ink-muted text-xs tabular-nums">{pct}%</span>
                  </div>
                )
              })}
            </div>
            <div className="flex justify-between mt-2 text-xs text-brand-ink-subtle">
              <span>Apr 17, 2026</span>
              <span>Jun 15, 2026</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-brand-surface border border-brand-hairline rounded-card p-6">
          <h2 className="text-xl font-bold text-brand-ink mb-1">Top Apps</h2>
          <p className="text-brand-ink-muted text-sm mb-4">
            Top opted-in applications by AI Gateway token volume this week
          </p>
          <div className="grid grid-cols-2 gap-x-6 gap-y-3">
            {apps.map((app) => {
              const inner = (
                <div className="flex items-start gap-2">
                  <span className="text-brand-ink-subtle text-sm w-5 shrink-0 tabular-nums">{app.id}</span>
                  <div>
                    <div className="text-brand-ink text-sm font-medium">{app.name}</div>
                    <div className="text-brand-ink-muted text-xs">{app.description}</div>
                  </div>
                </div>
              )
              return app.url ? (
                <a key={app.id} href={app.url} target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                  {inner}
                </a>
              ) : (
                <div key={app.id}>{inner}</div>
              )
            })}
          </div>
        </div>

        <div className="bg-brand-surface border border-brand-hairline rounded-card p-6 relative overflow-hidden">
          <div className="orb orb-lavender" style={{ width: 200, height: 200, bottom: -60, right: -40 }} />
          <div className="relative z-10">
            <h2 className="text-xl font-bold text-brand-ink mb-1">Top Providers</h2>
            <p className="text-brand-ink-muted text-sm mb-4">
              Leading AI labs by model count
            </p>
            <div className="space-y-2">
              {topLabs.map((provider, i) => (
                <div key={provider.provider} className="flex items-center gap-2 text-sm">
                  <span className="text-brand-ink-subtle w-5 shrink-0 text-right tabular-nums">{i + 1}</span>
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold border ${getProviderColor(provider.provider)}`}>
                    {provider.provider.slice(0, 4)}
                  </span>
                  <span className="text-brand-ink capitalize">{provider.provider}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
