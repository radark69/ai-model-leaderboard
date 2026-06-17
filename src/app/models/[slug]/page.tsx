import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getModelBySlug, getModels } from "@/lib/models"
import { CATEGORIES } from "@/lib/types"
import ProviderIcon from "@/components/ProviderIcon"

interface Props {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getModels().map((m) => ({ slug: m.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const model = getModelBySlug(slug)
  if (!model) return {}

  const ranked = CATEGORIES.filter((c) => model.tiers[c.id])
  const tierStr = ranked.length
    ? `Rankings: ${ranked.map((c) => `${c.label} Tier ${model.tiers[c.id]?.tier}`).join(", ")}.`
    : ""
  const bestTier = ranked.length > 0 ? Math.max(...ranked.map(c => model.tiers[c.id]?.score ?? 0)) : ""

  return {
    title: `${model.name} \u2014 AI Model Details & Rankings`,
    description: `${model.name} by ${model.provider}. ${tierStr} Context: ${model.context_window.toLocaleString()} tokens. Input: $${model.input_price}/M, Output: $${model.output_price}/M. License: ${model.license}.`,
    keywords: [
      model.name, `${model.provider} AI`, `${model.name} ELO`, `${model.name} pricing`,
      `${model.provider} model`, `AI model ${model.name}`,
      ...ranked.map(c => `${c.label} AI ${model.name}`),
    ],
    openGraph: {
      title: `${model.name} \u2014 AI Model Tier List`,
      description: `${model.name} by ${model.provider}. Best tier: ${ranked[0]?.label ?? "N/A"} ${bestTier ? `(${bestTier} ELO)` : ""}. ${tierStr}`,
    },
  }
}

function formatPrice(n: number) {
  if (n === 0) return "\u2014"
  if (n < 0.01) return `$${n.toFixed(4)}`
  return `$${n.toFixed(2)}`
}

function formatContext(n: number) {
  return n.toLocaleString()
}

const TIER_COLORS: Record<string, string> = {
  S: "bg-violet-600",
  A: "bg-blue-600",
  B: "bg-emerald-600",
  C: "bg-amber-600",
  D: "bg-red-600",
}

export default async function ModelDetail({ params }: Props) {
  const { slug } = await params
  const model = getModelBySlug(slug)
  if (!model) notFound()

  const rankedTiers = CATEGORIES.filter((c) => model.tiers[c.id])
  const allModels = getModels()
  const similarModels = allModels
    .filter((m) => m.slug !== model.slug)
    .filter((m) =>
      rankedTiers.some((c) => {
        const a = m.tiers[c.id]
        const b = model.tiers[c.id]
        return a && b && a.tier === b.tier
      }),
    )
    .slice(0, 4)

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://bestrankingai.com" },
      { "@type": "ListItem", position: 2, name: `${rankedTiers[0]?.label ?? "General"} Tier List`, item: `https://bestrankingai.com/tier/${rankedTiers[0]?.id ?? "general"}` },
      { "@type": "ListItem", position: 3, name: model.name, item: `https://bestrankingai.com/models/${model.slug}` },
    ],
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: model.name,
    applicationCategory: "AI",
    operatingSystem: "Web",
    description: `${model.name} by ${model.provider}. ${rankedTiers.length ? `Tier rankings: ${rankedTiers.map(c => `${c.label}: ${model.tiers[c.id]?.tier} (ELO ${model.tiers[c.id]?.score})`).join(", ")}.` : ""} Context: ${model.context_window.toLocaleString()} tokens. License: ${model.license}.`,
    offers: {
      "@type": "Offer",
      price: model.input_price + model.output_price > 0 ? Math.min(model.input_price, model.output_price) : 0,
      priceCurrency: "USD",
      description: `Input: $${model.input_price}/M tokens, Output: $${model.output_price}/M tokens`,
    },
    ...(rankedTiers.length > 0 && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: Math.max(...rankedTiers.map(c => model.tiers[c.id]?.score ?? 0)).toString(),
        bestRating: "2000",
        worstRating: "0",
        ratingCount: "1",
        name: "Arena AI ELO Score",
      },
    }),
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
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center gap-2 text-sm text-zinc-500 mb-6">
        <Link href="/" className="hover:text-zinc-300 transition-colors">
          Home
        </Link>
        <span className="text-zinc-700">/</span>
        <Link href={`/tier/${rankedTiers[0]?.id ?? "general"}`} className="hover:text-zinc-300 transition-colors">
          {rankedTiers[0]?.label ?? "General"}
        </Link>
        <span className="text-zinc-700">/</span>
        <span className="text-zinc-300">{model.name}</span>
      </div>

      <div className="bg-zinc-900/50 rounded-lg border border-zinc-800 p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">
                {model.name}
              </h1>
              <p className="flex items-center gap-1.5 text-zinc-400 text-sm">
                <ProviderIcon provider={model.provider} size={16} />
                {model.provider}
              </p>
            </div>
          <a
            href={`/go/${model.slug}`}
            className="inline-block bg-violet-600 hover:bg-violet-500 text-white px-6 py-2.5 rounded-lg text-sm font-medium transition-colors text-center shrink-0"
          >
            Use on OpenRouter &rarr;
          </a>
        </div>

        {rankedTiers.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {rankedTiers.map((c) => (
              <Link
                key={c.id}
                href={`/tier/${c.id}`}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-white ${
                  TIER_COLORS[model.tiers[c.id]?.tier ?? ""] ?? "bg-zinc-700"
                }`}
              >
                {c.label}: {model.tiers[c.id]?.tier}
              </Link>
            ))}
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-8 text-sm mb-6">
          <div>
            <span className="text-zinc-500 block text-xs uppercase tracking-wider mb-1">
              Slug
            </span>
            <span className="text-zinc-300 font-mono text-xs">
              {model.slug}
            </span>
          </div>
          <div>
            <span className="text-zinc-500 block text-xs uppercase tracking-wider mb-1">
              Provider
            </span>
            <span className="text-zinc-300">{model.provider}</span>
          </div>
          <div>
            <span className="text-zinc-500 block text-xs uppercase tracking-wider mb-1">
              Context Window
            </span>
            <span className="text-zinc-300">
              {formatContext(model.context_window)} tokens
            </span>
          </div>
          <div>
            <span className="text-zinc-500 block text-xs uppercase tracking-wider mb-1">
              License
            </span>
            <span
              className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
                model.license === "open"
                  ? "bg-green-900/50 text-green-400"
                  : model.license === "closed"
                    ? "bg-red-900/50 text-red-400"
                    : "bg-zinc-800 text-zinc-400"
              }`}
            >
              {model.license}
            </span>
          </div>
          <div>
            <span className="text-zinc-500 block text-xs uppercase tracking-wider mb-1">
              Input Price
            </span>
            <span className="text-zinc-300">
              {formatPrice(model.input_price)} / 1M tokens
            </span>
          </div>
          <div>
            <span className="text-zinc-500 block text-xs uppercase tracking-wider mb-1">
              Output Price
            </span>
            <span className="text-zinc-300">
              {formatPrice(model.output_price)} / 1M tokens
            </span>
          </div>
        </div>

        <Link
          href={`/compare?model=${model.slug}`}
          className="inline-block text-sm text-violet-400 hover:text-violet-300 transition-colors font-medium"
        >
          Compare this model &rarr;
        </Link>
      </div>

      {similarModels.length > 0 && (
        <div className="mt-10">
          <h2 className="text-lg font-semibold text-white mb-4">
            Similar Models
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {similarModels.map((m) => (
              <Link
                key={m.slug}
                href={`/models/${m.slug}`}
                className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-4 hover:border-zinc-600 transition-colors"
              >
                <div className="flex items-center gap-1.5">
                  <ProviderIcon provider={m.provider} size={14} />
                  <div className="text-sm font-medium text-white truncate">
                    {m.name}
                  </div>
                </div>
                <div className="text-xs text-zinc-500 truncate mt-0.5">
                  {m.provider}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
    </>
  )
}
