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
    { url: `${BASE}/about`, lastModified: new Date("2026-06-01"), changeFrequency: "monthly" as const, priority: 0.4 },
    { url: `${BASE}/privacy`, lastModified: new Date("2026-06-01"), changeFrequency: "monthly" as const, priority: 0.3 },
    { url: `${BASE}/terms`, lastModified: new Date("2026-06-01"), changeFrequency: "monthly" as const, priority: 0.3 },
    { url: `${BASE}/contact`, lastModified: new Date("2026-06-01"), changeFrequency: "monthly" as const, priority: 0.3 },
    { url: `${BASE}/how-it-works`, lastModified: new Date("2026-06-01"), changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${BASE}/blog`, lastModified: new Date("2026-08-10"), changeFrequency: "weekly" as const, priority: 0.6 },
    { url: `${BASE}/blog/chatgpt-vs-claude-vs-gemini-2026`, lastModified: new Date("2026-08-10"), changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${BASE}/blog/best-ai-image-generators-2026`, lastModified: new Date("2026-08-08"), changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${BASE}/blog/best-free-ai-models-2026`, lastModified: new Date("2026-08-06"), changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${BASE}/blog/best-ai-models-vision-multimodal-2026`, lastModified: new Date("2026-08-04"), changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${BASE}/blog/best-ranking-ai-models-2026`, lastModified: new Date("2026-06-18"), changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${BASE}/blog/ai-model-leaderboard-guide`, lastModified: new Date("2026-06-18"), changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${BASE}/blog/how-ai-model-rankings-work`, lastModified: new Date("2026-06-15"), changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${BASE}/blog/best-ai-models-for-coding-2026`, lastModified: new Date("2026-06-14"), changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${BASE}/blog/choosing-right-llm-developers-guide`, lastModified: new Date("2026-06-13"), changeFrequency: "monthly" as const, priority: 0.5 },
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
