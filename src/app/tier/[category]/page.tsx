import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getCategoryLeaderboard, getLastUpdated } from "@/lib/models"
import { CATEGORIES } from "@/lib/types"

const BASE = "https://bestrankingai.com"
import TierList from "@/components/TierList"
import AdSense from "@/components/AdSense"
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
  const labels = cat.label.toLowerCase()

  return {
    title: `Best ${cat.label} AI Models 2026`,
    description: `Top ${cat.label} AI models ranked by ELO. S/A/B/C/D tiers based on Arena AI blind comparisons, updated weekly.`,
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
      <TierList models={leaderboard} categoryLabel={cat.label} />

      <AdSense slot="1234567893" layout="horizontal" className="my-8" />

      <section className="max-w-7xl mx-auto px-4 py-8 space-y-3 border-t border-brand-hairline mt-4">
        <h2 className="text-lg font-semibold text-brand-ink">About the {cat.label} tier list</h2>
        <p className="text-brand-ink-muted text-sm leading-relaxed">
          Compare the best {cat.label.toLowerCase()} AI models ranked by community ELO scores from
          Arena AI blind pairwise comparisons. Our {cat.label.toLowerCase()} AI model tier list
          includes {leaderboard.length} models from {new Set(leaderboard.map(l => l.model.provider)).size} leading AI labs
          including {[...new Set(leaderboard.map(l => l.model.provider))].slice(0, 3).join(", ")}. Each model
          earns an S/A/B/C/D tier based on its performance in blind user evaluations where voters
          choose the better response without knowing which model generated it.
        </p>
        <p className="text-brand-ink-muted text-sm leading-relaxed">
          {cat.intro}
        </p>
        <p className="text-brand-ink-muted text-sm leading-relaxed">
          Find the top-rated {cat.label.toLowerCase()} AI for your workflow and see how models
          compare across S, A, B, C, and D tiers. Use the search and filter tools above to narrow
          down models by name or tier. Click any model to view detailed specifications including
          pricing, context window size, and license type. Rankings are updated weekly from the
          latest Arena AI and OpenRouter data.
        </p>
<p className="text-xs text-brand-ink-subtle pt-1">
          Last updated: {getLastUpdated()} &mdash; Data refreshed weekly from Arena AI & OpenRouter
        </p>
      </section>

      <AdSense slot="1234567894" layout="rectangle" className="my-8 mx-auto" />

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
