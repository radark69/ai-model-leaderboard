import fs from "fs"
import path from "path"
import type { Model } from "@/lib/types"
import { CATEGORIES } from "@/lib/types"

export { CATEGORIES } from "@/lib/types"

const dataPath = path.join(process.cwd(), "public", "data", "models.json")

export function getModels(): Model[] {
  const raw = fs.readFileSync(dataPath, "utf-8")
  return JSON.parse(raw)
}

export function getModelBySlug(slug: string): Model | undefined {
  return getModels().find((m) => m.slug === slug)
}

export function getCategoryLeaderboard(categoryId: string) {
  const models = getModels()
  return models
    .filter((m) => m.tiers[categoryId] != null)
    .sort((a, b) => (a.tiers[categoryId]?.rank ?? 999) - (b.tiers[categoryId]?.rank ?? 999))
    .map((m) => ({ model: m, info: m.tiers[categoryId]! }))
}

export function getLastUpdated(): string {
  try {
    const stats = fs.statSync(dataPath)
    return stats.mtime.toISOString().split("T")[0]
  } catch {
    return new Date().toISOString().split("T")[0]
  }
}

export function getCategoryStats() {
  const models = getModels()
  return CATEGORIES.map((cat) => {
    const ranked = models.filter((m) => m.tiers[cat.id])
    const counts: Record<string, number> = { S: 0, A: 0, B: 0, C: 0, D: 0 }
    ranked.forEach((m) => {
      const t = m.tiers[cat.id]?.tier
      if (t && t in counts) counts[t]++
    })
    const sorted = [...ranked].sort(
      (a, b) => (a.tiers[cat.id]?.rank ?? 999) - (b.tiers[cat.id]?.rank ?? 999),
    )
    const topModel = sorted[0] ?? null
    return {
      ...cat,
      count: ranked.length,
      counts,
      topModel,
    }
  })
}
