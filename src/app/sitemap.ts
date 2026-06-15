import type { MetadataRoute } from "next"
import { getModels } from "@/lib/models"
import { CATEGORIES } from "@/lib/types"

export const dynamic = "force-static"

const BASE = "https://ai-model-leaderboard.vercel.app"

export default function sitemap(): MetadataRoute.Sitemap {
  const models = getModels()

  const modelUrls = models.map((m) => ({
    url: `${BASE}/models/${m.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }))

  const tierUrls = CATEGORIES.map((c) => ({
    url: `${BASE}/tier/${c.id}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: 0.9,
  }))

  return [
    {
      url: BASE,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    ...tierUrls,
    {
      url: `${BASE}/compare`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.6,
    },
    ...modelUrls,
  ]
}
