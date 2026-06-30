import type { Metadata } from "next"
import { getModels, getLastUpdated } from "@/lib/models"
import { CATEGORIES } from "@/lib/types"
import HomeCards from "@/components/HomeCards"

export const metadata: Metadata = {
  title: "Best Ranking AI Models \u2014 Tier List & Leaderboard 2026",
  description:
    "Find the best ranking AI models in our tier list. Compare top AI models by community ELO scores across coding, image, reasoning, writing & general.",
  keywords: [
    "best ranking ai", "AI model tier list", "AI leaderboard 2026",
    "best AI models ranked", "top AI models comparison",
  ],
  alternates: {
    canonical: "https://bestrankingai.com",
  },
}

const faqData = [
  {
    question: "What is the best AI model overall?",
    answer: (name: string) => `The top-ranked model in our general AI tier list is ${name || "updated weekly"} with an ELO score from Arena AI blind user votes. Our S/A/B/C/D tier system ranks models from best to worst based on community preference. S tier represents the top 5% of all AI models available today. Rankings are determined by thousands of blind pairwise comparisons where users vote for the better response without knowing which model generated it.`,
  },
  {
    question: "How are AI models ranked in this tier list?",
    answer: () => "Models are ranked using ELO scores from Arena AI (formerly LMSYS Chatbot Arena), where real users vote in blind comparisons. S tier = top 5%, A tier = top 20%, B tier = top 50%, C tier = top 80%, D tier = bottom 20%. Data is fetched weekly from Arena AI and OpenRouter APIs and the rankings recalculated automatically. The ELO system ensures that rankings reflect true community preference by accounting for the difficulty of each match-up.",
  },
  {
    question: "What is the best AI model for coding?",
    answer: () => "The coding tier list ranks AI coding assistants by ELO score. Each model earns an S/A/B/C/D tier based on its performance in blind code generation comparisons. Visit the coding tier page to see the full ranking of best AI models for programming and software development. Coding models are evaluated on their ability to generate correct, efficient, and well-structured code across multiple programming languages.",
  },
  {
    question: "Which AI model is best for image generation?",
    answer: () => "The image generation tier list ranks AI image models including GPT Image, Stable Diffusion, Flux, Midjourney, and others by community preference ELO scores. Check the image generation tier page for the latest rankings of the best AI image generators. Models are evaluated on image quality, prompt adherence, artistic style, and generation speed.",
  },
  {
    question: "How often is the AI model ranking updated?",
    answer: () => "New rankings are fetched every Monday from the Arena AI leaderboard and OpenRouter APIs. The site auto-deploys with the latest data, so tier lists are never more than a week old. Rankings shift as new models are released and existing models improve. Major model releases from providers like Anthropic, OpenAI, Google, and Meta often cause significant reshuffling of the rankings.",
  },
  {
    question: "What do S, A, B, C, and D tiers mean?",
    answer: () => "S tier = top 5% of models. A tier = next 15% (top 5-20%). B tier = next 30% (top 20-50%). C tier = next 30% (top 50-80%). D tier = bottom 20%. Tiers are recalculated each week as new Arena AI data arrives and model rankings shift. Only models with sufficient vote counts are included to ensure statistical significance of the rankings.",
  },
  {
    question: "How can I compare two AI models?",
    answer: () => "Use our compare tool to put any two AI models side by side. Compare ELO scores, pricing, context windows, providers, and license types. See which model wins in each category with our automatic winner highlighting. You can compare models across different providers and price points to find the best value for your specific use case.",
  },
  {
    question: "What data sources power these rankings?",
    answer: () => "Our rankings are powered by Arena AI (formerly LMSYS Chatbot Arena), which collects blind pairwise comparisons from real users. We supplement this with pricing and capability data from OpenRouter's API. Arena AI is widely regarded as the most unbiased public benchmark since users vote without knowing which model they're evaluating.",
  },
  {
    question: "Can I submit a new model or correct data?",
    answer: () => "Yes! If a model is missing from our rankings or you notice incorrect data, please open an issue on our GitHub repository. Models are automatically added as they appear in Arena AI, but there may be a short delay between a model's release and its appearance in our tier lists.",
  },
  {
    question: "Are these rankings suitable for production decisions?",
    answer: () => "Our rankings are a useful starting point for model selection, but we recommend testing models on your specific use case before committing to production. Community preference scores may not perfectly predict performance in specialized domains. Always evaluate models against your own benchmarks and requirements.",
  },
  {
    question: "How do pricing and context window affect tier placement?",
    answer: () => "Tier placement is based purely on ELO scores from Arena AI blind comparisons and does not factor in pricing or context window size. A model might be S tier for quality but expensive, while a B tier model could offer better value for certain use cases. Use the model detail pages to compare pricing alongside tier rankings.",
  },
  {
    question: "What is the difference between open and closed license models?",
    answer: () => "Open license models (like Llama, Mistral, and Qwen) have publicly available weights that can be self-hosted, modified, and used commercially under permissive licenses. Closed license models (like GPT-4, Claude, and Gemini) are only accessible through API endpoints. Our tier lists include both types so you can compare quality regardless of licensing model.",
  },
]

export default function Home() {
  const models = getModels()
  const topGeneral = models
    .filter(m => m.tiers["general"] != null)
    .sort((a, b) => (b.tiers["general"]?.score ?? 0) - (a.tiers["general"]?.score ?? 0))[0]

  const generalCategory = CATEGORIES.find(c => c.id === "general")
  const generalId = generalCategory?.id || CATEGORIES[0]?.id || "general"
  const topModels = models
    .filter(m => m.tiers[generalId] != null)
    .sort((a, b) => (b.tiers[generalId]?.score ?? 0) - (a.tiers[generalId]?.score ?? 0))
    .slice(0, 10)
    .map((m, index) => ({
      ...m,
      rank: index + 1,
      score: m.tiers[generalId]?.score ?? 0,
    }))
  const maxScore = topModels.length > 0 ? topModels[0].score : 1

  const providerCounts: Record<string, number> = {}
  models.forEach(m => {
    providerCounts[m.provider] = (providerCounts[m.provider] || 0) + 1
  })
  const topLabs = Object.entries(providerCounts)
    .map(([provider, count]) => ({ provider, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10)
  const totalModels = models.length
  const maxCount = topLabs.length > 0 ? topLabs[0].count : 1

  const apps = [
    { id: 1, name: "Cline", description: "Open source AI coding" },
    { id: 2, name: "Command Code", description: "AI coding agent that learns your taste" },
    { id: 3, name: "Poke", description: "AI assistant that lives in iMessage, Telegram, and SMS" },
    { id: 4, name: "Zo Computer", description: "Powerful AI in your personal cloud" },
    { id: 5, name: "Kilo Code", description: "AI coding agent for VS Code" },
    { id: 6, name: "opencode", description: "AI coding agent built for the terminal" },
    { id: 7, name: "Goblins", description: "Education AI app for tutoring" },
    { id: 8, name: "Hermes Agent", description: "Self-improving AI agent" },
    { id: 9, name: "Ditto", description: "Personalized AI matchmaking service" },
    { id: 10, name: "AI Studio", description: "Google's platform for Gemini models", url: "https://aistudio.google.com/" },
  ]

  return (
    <>
      <section className="max-w-7xl mx-auto px-4 pt-8 pb-4 relative">
        <div className="orb orb-terracotta" style={{ width: 400, height: 400, top: -120, left: -100, opacity: 0.1 }} />
        <div className="orb orb-amber" style={{ width: 350, height: 350, top: 200, right: -120, opacity: 0.08 }} />
        <div className="orb orb-lavender" style={{ width: 300, height: 300, bottom: -100, left: '30%', opacity: 0.06 }} />
        <div className="max-w-3xl">
          <h1 className="text-2xl md:text-3xl font-bold text-brand-ink mb-4">
            Best Ranking AI Models &mdash; Community-Driven Tier List
          </h1>
          <p className="text-brand-ink-muted text-sm leading-relaxed mb-3">
            Looking for the <strong className="text-brand-ink">best ranking AI</strong> models?
            Welcome to the AI Model Tier List, the most comprehensive community-driven ranking of
            AI models available today. Our tier system rates hundreds of language models, image
            generators, coding assistants, reasoning engines, and creative writing tools using
            <strong className="text-brand-ink"> ELO scores</strong> from Arena AI (formerly LMSYS
            Chatbot Arena), where real users vote in thousands of blind pairwise comparisons every day.
            This is the definitive <strong className="text-brand-ink">best ranking AI</strong> leaderboard.
          </p>
          <p className="text-xs text-brand-ink-subtle mt-4">
            Last updated: {getLastUpdated()} &mdash; Data refreshed weekly from Arena AI &amp; OpenRouter
          </p>
        </div>
      </section>

      <HomeCards
        topModels={topModels}
        topLabs={topLabs}
        apps={apps}
        maxScore={maxScore}
        maxCount={maxCount}
        totalModels={totalModels}
      />

      <section className="max-w-7xl mx-auto px-4 pb-8 relative">
        <div className="max-w-3xl">
          <p className="text-brand-ink-muted text-sm leading-relaxed mb-3">
            Unlike marketing benchmarks or synthetic tests, our <strong className="text-brand-ink">AI model rankings</strong> reflect
            how models actually perform when judged by real people. Each model earns an S/A/B/C/D tier
            based on its ELO score percentile: <strong className="text-brand-ink">S Tier</strong> (top 5%),
            <strong className="text-brand-ink">A Tier</strong> (top 20%),
            <strong className="text-brand-ink">B Tier</strong> (top 50%),
            <strong className="text-brand-ink">C Tier</strong> (top 80%), and
            <strong className="text-brand-ink">D Tier</strong> (bottom 20%). The
            <strong className="text-brand-ink"> best ranking AI</strong> models consistently sit at the
            top of our S Tier, representing the absolute best in each category. Rankings are updated
            weekly from the latest Arena AI and OpenRouter data.
          </p>
          <p className="text-brand-ink-muted text-sm leading-relaxed mb-3">
            Browse our <strong className="text-brand-ink">AI model tier list</strong> by category to find
            the best model for your specific needs. Whether you are a developer evaluating coding
            assistants, a researcher comparing reasoning capabilities, or a creator exploring image
            generation tools, our <strong className="text-brand-ink">best ranking AI</strong> tier lists
            help you make informed decisions. Each model page includes detailed specifications, pricing,
            context window size, and license type so you can compare options side by side.
          </p>
          <p className="text-brand-ink-muted text-sm leading-relaxed">
            With <strong className="text-brand-ink">{models.length} models</strong> tracked across{" "}
            <strong className="text-brand-ink">{CATEGORIES.length} categories</strong> and{" "}
            <strong className="text-brand-ink">{topLabs.length}+ providers</strong>, this is the
            most up-to-date <strong className="text-brand-ink">best ranking AI</strong> leaderboard
            available. All tiers and ELO scores are calculated from Arena AI blind user votes. Check
            back every week as new models enter the arena and rankings evolve.
          </p>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "@id": "https://bestrankingai.com/#faq",
            mainEntityOfPage: "https://bestrankingai.com",
            mainEntity: faqData.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: f.answer(topGeneral?.name ?? "the current leader"),
              },
            })),
          }),
        }}
      />

      <section className="max-w-5xl mx-auto px-4 pb-16">
        <h2 className="text-xl font-bold text-brand-ink mb-6">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {faqData.map((faq, i) => (
            <details
              key={i}
              className="bg-brand-surface border border-brand-hairline rounded-card open:border-terracotta/30 transition-colors group"
            >
              <summary className="px-5 py-4 text-sm font-medium text-brand-ink cursor-pointer hover:text-terracotta transition-colors list-none flex items-center justify-between">
                <span>{faq.question}</span>
                <span className="text-brand-ink-subtle text-xs group-open:rotate-45 transition-transform pl-2">+</span>
              </summary>
              <p className="px-5 pb-4 text-sm text-brand-ink-muted leading-relaxed border-t border-brand-hairline pt-3">
                {faq.answer(topGeneral?.name ?? "the current leader")}
              </p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}
