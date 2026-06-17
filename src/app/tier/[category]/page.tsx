import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getCategoryLeaderboard } from "@/lib/models"
import { CATEGORIES } from "@/lib/types"

const BASE = "https://bestrankingai.com"
import TierList from "@/components/TierList"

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
    title: `${cat.label} Tier List`,
    description: `${cat.label} AI model tier rankings. ${cat.desc}. Top ${labels} models: ${top5}. S/A/B/C/D tiers based on Arena AI ELO scores, updated weekly. Compare the best ${labels} AI models.`,
    keywords: [
      `${labels} AI model`, `${labels} tier list`, `best ${labels} AI`,
      `${labels} AI ranking`, `top ${labels} language model`, `${labels} LLM`,
      `${labels} coding assistant`, `${labels} AI comparison`,
    ],
    openGraph: {
      title: `${cat.label} Tier List \u2014 AI Model Rankings`,
      description: `${cat.label} AI model rankings. Top ${labels} models: ${top5}. Arena ELO scores.`,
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
        <div className="flex items-center gap-2 text-sm text-zinc-500 mb-4">
          <Link href="/" className="hover:text-zinc-300 transition-colors">
            Home
          </Link>
          <span className="text-zinc-700">/</span>
          <span className="text-zinc-300">{cat.label}</span>
        </div>
      </div>
      <section className="max-w-7xl mx-auto px-4 pb-2">
        <p className="text-zinc-400 text-sm leading-relaxed">
          Compare the best {cat.label.toLowerCase()} AI models ranked by community ELO scores.
          Our {cat.label.toLowerCase()} AI model tier list ranks top models from
          {leaderboard.length > 0 ? ` ${leaderboard[0].model.provider}` : ""} and other
          leading AI labs. Find the top-rated {cat.label.toLowerCase()} AI for your workflow
          and see how models compare across S, A, B, C, and D tiers based on Arena AI blind
          user votes. Data updated weekly.
        </p>
      </section>
      <TierList models={leaderboard} categoryLabel={cat.label} />
    </>
  )
}
