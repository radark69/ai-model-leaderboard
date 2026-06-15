import type { MetadataRoute } from "next"
import { getModels } from "@/lib/models"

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

  return [
    {
      url: BASE,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${BASE}/compare`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.6,
    },
    ...modelUrls,
  ]
}
