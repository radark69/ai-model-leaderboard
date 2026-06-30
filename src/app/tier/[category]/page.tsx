import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getCategoryLeaderboard, getLastUpdated } from "@/lib/models"
import { CATEGORIES } from "@/lib/types"

const BASE = "https://bestrankingai.com"
import TierList from "@/components/TierList"
import type { MetadataRoute } from "next"

interface Props {
  params: Promise<{ category: string }>
}

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params
  const cat = CATEGORIES.find((c) => c.id === category)
  if (!cat) return {}

  const lb = getCategoryLeaderboard(category)
  const top5 = lb.slice(0, 5).map((m) => m.model.name).join(", ")
  const labels = cat.label.toLowerCase()

  return {
    title: `Best ${cat.label} AI Models 2026`,
    description: `${cat.label} AI model tier rankings. Best ranking ${labels} AI models compared: ${top5}. S/A/B/C/D tiers based on Arena AI ELO scores, updated weekly. Find the best ${labels} AI for your needs.`,
    keywords: [
      `best ranking ai ${labels}`, `${labels} AI model`, `${labels} tier list`,
      `best ${labels} AI`, `${labels} AI ranking`, `top ${labels} language model`,
      `${labels} LLM`, `${labels} coding assistant`, `${labels} AI comparison`,
    ],
    alternates: {
      canonical: `${BASE}/tier/${cat.id}`,
    },
  }
}

export default async function TierPage({ params }: Props) {
  const { category } = await params
  const cat = CATEGORIES.find((c) => c.id === category)
  if (!cat) notFound()

  const leaderboard = getCategoryLeaderboard(category)

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: `${cat.label} Tier List`, item: `${BASE}/tier/${cat.id}` },
    ],
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${cat.label} AI Model Tier List`,
    description: cat.desc,
    itemListElement: leaderboard.map(({ model, info }, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "SoftwareApplication",
        name: model.name,
        url: `https://bestrankingai.com/models/${model.slug}`,
        applicationCategory: "AI",
        description: `${model.name} by ${model.provider}. Tier: ${info.tier}, ELO: ${info.score}.`,
      },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-7xl mx-auto px-4 pt-6">
        <div className="flex items-center gap-2 text-sm text-brand-ink-muted mb-4">
          <Link href="/" className="hover:text-terracotta transition-colors">
            Home
          </Link>
          <span className="text-brand-hairline">/</span>
          <span className="text-brand-ink">{cat.label}</span>
        </div>
      </div>
      <section className="max-w-7xl mx-auto px-4 pb-2 space-y-3">
        <p className="text-brand-ink-muted text-sm leading-relaxed">
          Compare the best {cat.label.toLowerCase()} AI models ranked by community ELO scores from
          Arena AI blind pairwise comparisons. Our {cat.label.toLowerCase()} AI model tier list
          includes {leaderboard.length} models from {new Set(leaderboard.map(l => l.model.provider)).size} leading AI labs
          including {leaderboard.length > 0 ? `${leaderboard[0].model.provider}` : ""}
          {leaderboard.length > 2 ? `, ${leaderboard[1].model.provider}` : ""}
          {leaderboard.length > 3 ? `, and ${leaderboard[2].model.provider}` : ""}. Each model
          earns an S/A/B/C/D tier based on its performance in blind user evaluations where voters
          choose the better response without knowing which model generated it.
        </p>
        <p className="text-brand-ink-muted text-sm leading-relaxed">
          {cat.id === "coding" ? "Coding models are evaluated on their ability to generate correct, efficient, and well-documented code across multiple programming languages. The rankings reflect performance on a wide range of programming tasks from simple function implementation to complex algorithmic problem solving and codebase refactoring." : cat.id === "image" ? "Image generation models are evaluated on image quality, prompt adherence, artistic style diversity, and generation speed. Comparisons include a wide range of prompts from photorealistic scenes to artistic illustrations and creative designs." : cat.id === "reasoning" ? "Reasoning models are evaluated on mathematical problem solving, logical deduction, complex multi-step reasoning, and analytical thinking. These benchmarks test a model's ability to work through problems systematically rather than relying on pattern matching." : cat.id === "writing" ? "Creative writing models are evaluated on prose quality, narrative structure, character development, tone consistency, and originality. Rankings reflect performance across fiction, non-fiction, poetry, and professional writing tasks." : "General models are evaluated across all prompt types including everyday Q&A, analysis, explanation, summarization, and general knowledge tasks. This category represents the broadest measure of overall LLM quality and capability." }
        </p>
        <p className="text-brand-ink-muted text-sm leading-relaxed">
          Find the top-rated {cat.label.toLowerCase()} AI for your workflow and see how models
          compare across S, A, B, C, and D tiers. Use the search and filter tools below to narrow
          down models by name or tier. Click any model to view detailed specifications including
          pricing, context window size, and license type. Rankings are updated weekly from the
          latest Arena AI and OpenRouter data.
        </p>
      </section>
      <div className="max-w-7xl mx-auto px-4 pb-2">
        <p className="text-xs text-brand-ink-subtle">
          Last updated: {getLastUpdated()} &mdash; Data refreshed weekly from Arena AI &amp; OpenRouter
        </p>
      </div>
      <TierList models={leaderboard} categoryLabel={cat.label} />

      <section className="max-w-7xl mx-auto px-4 pb-16">
        <h2 className="text-lg font-semibold text-brand-ink mb-4">Browse More Categories</h2>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.filter((c) => c.id !== category).map((c) => (
            <Link
              key={c.id}
              href={`/tier/${c.id}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-button text-sm font-medium bg-brand-surface border border-brand-hairline text-brand-ink-muted hover:text-brand-ink hover:border-terracotta/50 transition-all duration-200"
            >
              {c.label} Tier List &rarr;
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
