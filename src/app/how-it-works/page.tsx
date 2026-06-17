import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "Learn how AI Model Tier List ranks AI models using ELO scores from Arena AI blind comparisons. Understand our S/A/B/C/D tier system, data sources, and weekly update process.",
  keywords: [
    "how AI ranking works", "AI tier system explained", "ELO scoring AI",
    "Arena AI methodology", "AI model evaluation", "ranking methodology",
  ],
  openGraph: {
    title: "How It Works \u2014 AI Model Tier List",
    description: "Learn how our AI model ranking system works, from ELO scores to tier classification.",
  },
}

export default function HowItWorksPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-white mb-6">How It Works</h1>

      <div className="space-y-8 text-zinc-300 text-sm leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-white mb-3">Data Collection</h2>
          <p className="text-zinc-400">
            Our rankings are built on data from two primary sources. <strong className="text-zinc-200">Arena AI</strong> (formerly
            LMSYS Chatbot Arena) provides ELO scores derived from thousands of blind pairwise comparisons
            where real users vote on model responses without knowing which model generated them.
            <strong className="text-zinc-200"> OpenRouter</strong> provides pricing data, context window sizes,
            and model availability information for each model listed on the platform.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white mb-3">ELO Score Calculation</h2>
          <p className="text-zinc-400">
            ELO scores are calculated using a modified version of the classic ELO rating system. Each model
            starts with a baseline score, and after each blind comparison, points are transferred between
            models based on whether the outcome matched the expected result. If a lower-ranked model beats a
            higher-ranked one, it gains more points than it would by beating a similarly ranked opponent.
            This system rewards consistent quality and surfaces genuinely capable models regardless of their
            provider or popularity.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white mb-3">Tier Classification</h2>
          <p className="text-zinc-400">
            Models are assigned to S/A/B/C/D tiers based on their ELO score percentile within each category.
            S Tier (top 5%) includes the absolute best performers. A Tier (top 5-20%) includes excellent
            models competitive with S tier in many scenarios. B Tier (top 20-50%) represents solid models
            suitable for most production use cases. C Tier (top 50-80%) covers capable models with some
            limitations. D Tier (bottom 20%) includes older or more specialized models. Tiers are recalculated
            weekly as new comparison data arrives.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white mb-3">Category System</h2>
          <p className="text-zinc-400">
            We track models across five distinct categories because a model that excels at one type of task
            may perform differently on another. Each category has its own ELO rankings derived from
            category-specific Arena AI comparisons. This allows developers to find the best model for their
            specific use case rather than relying on a single overall score that may not reflect
            performance in their domain.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white mb-3">Weekly Updates</h2>
          <p className="text-zinc-400">
            Our rankings are refreshed every Monday with the latest Arena AI and OpenRouter data. The update
            process pulls current ELO scores and pricing, recalculates tiers, and rebuilds the entire site
            to reflect the latest rankings. When new models enter the Arena and accumulate enough comparison
            votes to produce statistically significant scores, they are automatically included in the next
            weekly update.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white mb-3">Accuracy &amp; Limitations</h2>
          <p className="text-zinc-400">
            While Arena AI is widely regarded as the most unbiased public benchmark for LLM quality, the
            rankings have limitations. Community preference may not perfectly predict performance in
            specialized or niche domains. Newer models may have fewer total comparisons, making their ELO
            scores less statistically robust. We recommend using our rankings as a starting point for
            evaluation and testing shortlisted models on your specific use case before making production
            decisions.
          </p>
          <p className="text-zinc-400 mt-2">
            <Link href="/about" className="text-violet-400 hover:text-violet-300 transition-colors">
              Learn more about us &rarr;
            </Link>
          </p>
        </section>
      </div>
    </div>
  )
}
