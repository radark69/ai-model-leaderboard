import Link from "next/link"
import type { Model, CategoryDef } from "@/lib/types"

interface CategoryCard extends CategoryDef {
  count: number
  counts: Record<string, number>
  topModel: Model | null
}

const TIER_COLORS: Record<string, string> = {
  S: "bg-indigo-500",
  A: "bg-blue-500",
  B: "bg-emerald-500",
  C: "bg-yellow-500",
  D: "bg-red-500",
}

export default function HomeCards({ stats }: { stats: CategoryCard[] }) {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
          AI Model Tier List
        </h1>
        <p className="text-zinc-400 text-sm md:text-base">
          Community-ranked AI models by category. Based on Arena AI ELO scores,
          updated weekly.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {stats.map((cat) => (
          <Link
            key={cat.id}
            href={`/tier/${cat.id}`}
            className="bg-[#18181b] border border-zinc-800 rounded-xl p-5 hover:border-zinc-700 transition-colors group"
          >
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold text-white group-hover:text-indigo-400 transition-colors">
                {cat.label}
              </h2>
              <span className="text-xs text-zinc-500">{cat.count} models</span>
            </div>

            {cat.topModel && (
              <p className="text-sm text-zinc-400 mb-4 truncate">
                Top:{" "}
                <span className="text-zinc-300">{cat.topModel.name}</span>
              </p>
            )}

            <div className="flex gap-1.5 h-2">
              {(["S", "A", "B", "C", "D"] as const).map((tier) => {
                const count = cat.counts[tier] ?? 0
                const pct = cat.count > 0 ? (count / cat.count) * 100 : 0
                if (count === 0) return null
                return (
                  <div
                    key={tier}
                    className="relative flex-1 rounded-full overflow-hidden"
                    style={{ backgroundColor: "rgba(39,39,42,0.5)" }}
                  >
                    <div
                      className={`absolute inset-y-0 left-0 ${TIER_COLORS[tier]} rounded-full opacity-70`}
                      style={{ width: `${Math.max(pct, 4)}%` }}
                    />
                    <span
                      className="absolute inset-0 flex items-center justify-center text-[8px] font-bold text-white/80"
                      style={{ textShadow: "0 1px 2px rgba(0,0,0,0.5)" }}
                    >
                      {tier}
                    </span>
                  </div>
                )
              })}
            </div>

            <div className="flex justify-between text-[10px] text-zinc-600 mt-1.5">
              {(["S", "A", "B", "C", "D"] as const).map((tier) => (
                <span key={tier} className="w-full text-center">
                  {cat.counts[tier] ?? 0}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
