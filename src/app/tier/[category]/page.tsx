import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getCategoryLeaderboard } from "@/lib/models"
import { CATEGORIES } from "@/lib/types"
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

  return {
    title: `${cat.label} Tier List`,
    description: `${cat.label} AI model tier rankings. ${cat.desc}. Top models: ${top5}. S/A/B/C/D tiers based on Arena AI ELO scores, updated weekly.`,
    openGraph: {
      title: `${cat.label} Tier List \u2014 AI Model Rankings`,
      description: `${cat.label} AI model rankings. Top: ${top5}.`,
    },
  }
}

export default async function TierPage({ params }: Props) {
  const { category } = await params
  const cat = CATEGORIES.find((c) => c.id === category)
  if (!cat) notFound()

  const leaderboard = getCategoryLeaderboard(category)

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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TierList models={leaderboard} categoryLabel={cat.label} />
    </>
  )
}
