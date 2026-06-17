import type { MetadataRoute } from "next"
import { getModels } from "@/lib/models"
import { CATEGORIES } from "@/lib/types"

export const dynamic = "force-static"

const BASE = "https://bestrankingai.com"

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

  const staticPages = [
    { url: `${BASE}/about`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.4 },
    { url: `${BASE}/privacy`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.3 },
    { url: `${BASE}/terms`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.3 },
    { url: `${BASE}/contact`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.3 },
  ]

  return [
    {
      url: BASE,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    ...tierUrls,
    ...staticPages,
    {
      url: `${BASE}/compare`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.6,
    },
    ...modelUrls,
  ]
}
