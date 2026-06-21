import type { Metadata } from "next"
import { getModelBySlug, getModels } from "@/lib/models"
import GoRedirect from "@/components/GoRedirect"

export function generateStaticParams() {
  return getModels().map((m) => ({ slug: m.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const model = getModelBySlug(slug)
  if (!model) return {}
  return {
    title: `Use ${model.name} on OpenRouter \u2014 ${model.provider}`,
    description: `Redirecting to ${model.name} by ${model.provider} on OpenRouter. Compare pricing, ELO scores, and specifications before using this model.`,
    robots: { index: false },
    alternates: {
      canonical: `https://bestrankingai.com/go/${model.slug}`,
    },
  }
}

export default async function GoPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  return <GoRedirect slug={slug} />
}
