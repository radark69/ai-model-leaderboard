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
    ? ranked.map((c) => `${c.label}: ${model.tiers[c.id]?.tier}`).join(", ")
    : ""
  const descTierStr = ranked.length > 3
    ? ranked.slice(0, 3).map((c) => `${c.label}: ${model.tiers[c.id]?.tier}`).join(", ") + " & more"
    : tierStr
  const bestCategory = ranked.length > 0 ? ranked.reduce((best, c) => {
    const score = model.tiers[c.id]?.score ?? 0
    const bestScore = model.tiers[best.id]?.score ?? 0
    return score > bestScore ? c : best
  }) : null

  return {
    title: model.name,
    description: `${model.name} by ${model.provider}. ${descTierStr} Check pricing, context & more.`,
    keywords: [
      model.name, `${model.provider} AI`, `${model.name} ELO`, `${model.name} pricing`,
      `${model.provider} model`, `AI model ${model.name}`,
      ...ranked.map(c => `${c.label} AI ${model.name}`),
    ],
    alternates: {
      canonical: `https://bestrankingai.com/models/${model.slug}`,
    },
  }
}

function formatPrice(n: number) {
  if (n === 0) return "Free"
  const perM = n * 1_000_000
  if (perM < 0.01) return `$${perM.toFixed(4)}/1M`
  return `$${perM.toFixed(2)}/1M`
}

function formatContext(n: number) {
  return n.toLocaleString()
}

const TIER_BG: Record<string, string> = {
  S: "bg-amber-500/20 text-amber-300 border-amber-500/30 glow-amber",
  A: "bg-teal-500/20 text-teal-300 border-teal-500/30 glow-teal",
  B: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30 glow-emerald",
  C: "bg-terracotta/20 text-terracotta-light border-terracotta/30 glow-terracotta",
  D: "bg-red-500/20 text-red-300 border-red-500/30 glow-red",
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
    "@id": `https://bestrankingai.com/models/${model.slug}#softwareapplication`,
    url: `https://bestrankingai.com/models/${model.slug}`,
    name: model.name,
    applicationCategory: "AI",
    operatingSystem: "Web",
    description: `${model.name} by ${model.provider}. ${rankedTiers.length ? `Tier rankings: ${rankedTiers.map(c => `${c.label}: ${model.tiers[c.id]?.tier} (ELO ${model.tiers[c.id]?.score})`).join(", ")}.` : ""} Context: ${model.context_window.toLocaleString()} tokens. License: ${model.license}.`,
    offers: {
      "@type": "Offer",
      price: model.input_price + model.output_price > 0 ? Math.min(model.input_price, model.output_price) : 0,
      priceCurrency: "USD",
      description: `Input: ${model.input_price === 0 ? "Free" : "$" + (model.input_price * 1_000_000).toFixed(2) + "/1M tokens"}, Output: ${model.output_price === 0 ? "Free" : "$" + (model.output_price * 1_000_000).toFixed(2) + "/1M tokens"}`,
    },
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

      <div className="flex items-center gap-2 text-sm text-brand-ink-muted mb-6">
        <Link href="/" className="hover:text-terracotta transition-colors">
          Home
        </Link>
        <span className="text-brand-hairline">/</span>
        <Link href={`/tier/${rankedTiers[0]?.id ?? "general"}`} className="hover:text-terracotta transition-colors">
          {rankedTiers[0]?.label ?? "General"}
        </Link>
        <span className="text-brand-hairline">/</span>
        <span className="text-brand-ink">{model.name}</span>
      </div>

      <div className="bg-brand-surface border border-brand-hairline rounded-card-lg p-6 md:p-8 relative overflow-hidden">
        <div className="orb orb-terracotta" style={{ width: 200, height: 200, top: -80, right: -60 }} />
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-brand-ink mb-1">
                  {model.name}
                </h1>
                <p className="flex items-center gap-1.5 text-brand-ink-muted text-sm">
                  <ProviderIcon provider={model.provider} size={16} />
                  {model.provider}
                </p>
              </div>
            <div className="flex flex-col sm:flex-row gap-2 shrink-0">
              <a
                href={`/go/${model.slug}`}
                className="inline-block bg-terracotta hover:bg-terracotta-dark text-white px-6 py-2.5 rounded-button text-sm font-medium transition-all duration-200 text-center hover:shadow-glow"
              >
                Use on OpenRouter &rarr;
              </a>
              {model.provider === "google" && (
                <a
                  href="https://aistudio.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-brand-surface-elevated border border-brand-hairline hover:border-terracotta/30 text-brand-ink px-6 py-2.5 rounded-button text-sm font-medium transition-all duration-200 text-center hover:shadow-card-hover"
                >
                  Try on AI Studio &rarr;
                </a>
              )}
            </div>
          </div>

          {rankedTiers.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {rankedTiers.map((c) => {
                const tier = model.tiers[c.id]?.tier ?? ""
                return (
                  <Link
                    key={c.id}
                    href={`/tier/${c.id}`}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${TIER_BG[tier] ?? "bg-brand-surface-elevated text-brand-ink-muted border-brand-hairline"}`}
                  >
                    {c.label}: {tier}
                  </Link>
                )
              })}
            </div>
          )}

          <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-8 text-sm mb-6">
            <div>
              <span className="text-brand-ink-subtle block text-xs uppercase tracking-wider mb-1">
                Slug
              </span>
              <span className="text-brand-ink-muted font-mono text-xs">
                {model.slug}
              </span>
            </div>
            <div>
              <span className="text-brand-ink-subtle block text-xs uppercase tracking-wider mb-1">
                Provider
              </span>
              <span className="text-brand-ink-muted">{model.provider}</span>
            </div>
            <div>
              <span className="text-brand-ink-subtle block text-xs uppercase tracking-wider mb-1">
                Context Window
              </span>
              <span className="text-brand-ink-muted">
                {formatContext(model.context_window)} tokens
              </span>
            </div>
            <div>
              <span className="text-brand-ink-subtle block text-xs uppercase tracking-wider mb-1">
                License
              </span>
              <span
                className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
                  model.license === "open"
                    ? "bg-teal-500/20 text-teal-300 border border-teal-500/30 glow-teal"
                    : model.license === "closed"
                      ? "bg-terracotta/20 text-terracotta-light border border-terracotta/30"
                      : "bg-brand-surface-elevated text-brand-ink-muted"
                }`}
              >
                {model.license}
              </span>
            </div>
            <div>
              <span className="text-brand-ink-subtle block text-xs uppercase tracking-wider mb-1">
                Input Price
              </span>
              <span className="text-brand-ink-muted">
                {formatPrice(model.input_price)} / 1M tokens
              </span>
            </div>
            <div>
              <span className="text-brand-ink-subtle block text-xs uppercase tracking-wider mb-1">
                Output Price
              </span>
              <span className="text-brand-ink-muted">
                {formatPrice(model.output_price)} / 1M tokens
              </span>
            </div>
          </div>

          <Link
            href="/compare"
            className="inline-block text-sm text-terracotta hover:text-terracotta-light transition-colors font-medium"
          >
            Compare this model &rarr;
          </Link>
        </div>
      </div>

      {/* Model Description */}
      <div className="bg-brand-surface border border-brand-hairline rounded-card p-6 mt-6 relative overflow-hidden">
        <div className="orb orb-amber" style={{ width: 150, height: 150, bottom: -50, left: -30 }} />
        <div className="relative z-10">
          <p className="text-brand-ink-muted text-sm leading-relaxed">
            {model.name} is a{model.license === "open" ? "n open-weights" : " "}
            AI model developed by {model.provider}, offering a context window of{" "}
            {model.context_window.toLocaleString()} tokens. It is priced at{" "}
            {model.input_price === 0 ? "Free" : `$${(model.input_price * 1_000_000).toFixed(2)}`} per million input tokens and{" "}
            {model.output_price === 0 ? "Free" : `$${(model.output_price * 1_000_000).toFixed(2)}`} per million output tokens.
            {rankedTiers.length > 0 ? ` ${model.name} achieves its strongest performance in the ${rankedTiers[0].label} category with a ${model.tiers[rankedTiers[0].id]?.tier} tier ranking (ELO ${model.tiers[rankedTiers[0].id]?.score}).` : ""}
            {rankedTiers.length > 1 ? ` It also ranks well in ${rankedTiers.slice(1, 3).map(c => `${c.label} (${model.tiers[c.id]?.tier} tier)`).join(" and ")}.` : ""}
            {" "}Use the tier links above to see how this model compares against competitors in each category, or use the compare tool to evaluate it side by side with other models.
          </p>
          <p className="text-brand-ink-subtle text-xs mt-3">
            Model data sourced from Arena AI and OpenRouter. Rankings based on blind community preference votes and may not reflect performance in specialized domains. Always evaluate models against your specific requirements.
          </p>
        </div>
      </div>

      {similarModels.length > 0 && (
        <div className="mt-10">
          <h2 className="text-lg font-semibold text-brand-ink mb-4">
            Similar Models
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {similarModels.map((m) => (
              <Link
                key={m.slug}
                href={`/models/${m.slug}`}
                className="bg-brand-surface border border-brand-hairline rounded-card p-4 hover:border-terracotta/30 hover:shadow-card-hover transition-all duration-200"
              >
                <div className="flex items-center gap-1.5">
                  <ProviderIcon provider={m.provider} size={14} />
                  <div className="text-sm font-medium text-brand-ink truncate">
                    {m.name}
                  </div>
                </div>
                <div className="text-xs text-brand-ink-muted truncate mt-0.5">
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
