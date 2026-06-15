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
  return {
    title: `${cat.label} Tier List \u2014 AI Model Leaderboard`,
    description: `Top AI models for ${cat.label.toLowerCase()}. ${cat.desc}. Ranked by Arena AI ELO scores.`,
  }
}

export default async function TierPage({ params }: Props) {
  const { category } = await params
  const cat = CATEGORIES.find((c) => c.id === category)
  if (!cat) notFound()

  const leaderboard = getCategoryLeaderboard(category)
  return <TierList models={leaderboard} categoryLabel={cat.label} />
}
