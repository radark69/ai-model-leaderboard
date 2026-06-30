import type { Metadata } from "next"
import { getModels, getLastUpdated } from "@/lib/models";
import { CATEGORIES } from "@/lib/types";
import ProviderIcon from "@/components/ProviderIcon";

export const metadata: Metadata = {
  title: "Best Ranking AI \u2014 AI Model Tier List & Leaderboard 2026",
  description:
    "Find the best ranking AI models in our comprehensive tier list. Compare top AI models by community ELO scores across coding, image generation, reasoning, writing & general use. Updated weekly with the latest Arena AI rankings.",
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
  const models = getModels();
  const topGeneral = models
    .filter(m => m.tiers["general"] != null)
    .sort((a, b) => (b.tiers["general"]?.score ?? 0) - (a.tiers["general"]?.score ?? 0))[0]

  // ---- Top Models (by General ELO) ----
  const generalCategory = CATEGORIES.find(c => c.id === "general");
  const generalId = generalCategory?.id || CATEGORIES[0]?.id || "general";
  const topModels = models
    .filter(m => m.tiers[generalId] != null)
    .sort((a, b) => (b.tiers[generalId]?.score ?? 0) - (a.tiers[generalId]?.score ?? 0))
    .slice(0, 10)
    .map((m, index) => ({
      ...m,
      rank: index + 1,
      score: m.tiers[generalId]?.score ?? 0,
    }));
  const maxScore = topModels.length > 0 ? topModels[0].score : 1;

  // ---- Top Labs (group by provider, count models) ----
  const providerCounts: Record<string, number> = {};
  models.forEach(m => {
    providerCounts[m.provider] = (providerCounts[m.provider] || 0) + 1;
  });
  const topLabs = Object.entries(providerCounts)
    .map(([provider, count]) => ({ provider, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);
  const totalModels = models.length;
  const maxCount = topLabs.length > 0 ? topLabs[0].count : 1;

  // ---- Top Apps (static data from screenshots) ----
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
    { id: 10, name: "Adstart", description: "All your e-commerce data in one place" },
  ];

  // ---- Top Providers (reuse lab data) ----
  const topProviders = topLabs;

  return (
    <>
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Row 1: Top Models + Top Labs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Top Models */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white">Top Models</h2>
          <p className="text-zinc-400 text-sm mb-4">
            Share of AI Gateway volume across the top models.
          </p>
          <div className="space-y-3">
            {topModels.map((model) => (
              <div key={model.slug} className="flex items-center gap-3">
                <span className="text-zinc-500 text-sm w-6">{model.rank}</span>
                <span className="flex items-center gap-2 flex-1 min-w-0">
                  <ProviderIcon provider={model.provider} size={18} />
                  <span className="text-white text-sm truncate">
                    {model.name}
                  </span>
                </span>
                <div className="w-24 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-violet-500 rounded-full"
                    style={{ width: `${(model.score / maxScore) * 100}%` }}
                  />
                </div>
                <span className="text-zinc-400 text-xs">{model.score}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Labs */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white">Top Labs</h2>
          <p className="text-zinc-400 text-sm mb-4">
            Share of AI Gateway token volume across the top labs.
          </p>
          <div className="space-y-3">
            {topLabs.map((lab) => (
              <div key={lab.provider} className="flex items-center gap-3">
                <span className="flex items-center gap-2 w-24 shrink-0">
                  <ProviderIcon provider={lab.provider} size={16} />
                  <span className="text-zinc-500 text-sm truncate">
                    {lab.provider}
                  </span>
                </span>
                <div className="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 rounded-full"
                    style={{ width: `${(lab.count / maxCount) * 100}%` }}
                  />
                </div>
                <span className="text-zinc-400 text-xs">
                  {((lab.count / totalModels) * 100).toFixed(1)}%
                </span>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs text-zinc-500">
            <span>Apr 17, 2026</span>
            <span>Jun 15, 2026</span>
          </div>
        </div>
      </div>

      {/* Row 2: Top Apps + Top Providers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Top Apps */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white">Top Apps</h2>
          <p className="text-zinc-400 text-sm mb-4">
            Top opted-in applications by Al Gateway token volume this week.
          </p>
          <div className="grid grid-cols-2 gap-x-6 gap-y-3">
            {apps.map((app) => (
              <div key={app.id} className="flex items-start gap-2">
                <span className="text-zinc-500 text-sm w-5 shrink-0">
                  {app.id}
                </span>
                <div>
                  <div className="text-white text-sm font-medium">{app.name}</div>
                  <div className="text-zinc-500 text-xs">{app.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Providers */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white">Top Providers</h2>
          <p className="text-zinc-400 text-sm mb-4">
            Top AI providers by AI Gateway token volume this week.
          </p>
          <div className="space-y-2">
            {topProviders.map((provider, i) => (
              <div key={provider.provider} className="flex items-center gap-2 text-sm">
                <span className="text-zinc-500 w-5 shrink-0 text-right">{i + 1}</span>
                <ProviderIcon provider={provider.provider} size={16} />
                <span className="text-white">{provider.provider}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* Intro Section */}
    <section className="max-w-7xl mx-auto px-4 pb-4">
      <div className="max-w-3xl">
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-4">
          Best Ranking AI Models &mdash; Community-Driven Tier List
        </h1>
        <p className="text-zinc-400 text-sm leading-relaxed mb-3">
          Looking for the <strong className="text-zinc-200">best ranking AI</strong> models?
          Welcome to the AI Model Tier List, the most comprehensive community-driven ranking of
          AI models available today. Our tier system rates hundreds of language models, image
          generators, coding assistants, reasoning engines, and creative writing tools using
          <strong className="text-zinc-200"> ELO scores</strong> from Arena AI (formerly LMSYS
          Chatbot Arena), where real users vote in thousands of blind pairwise comparisons every day.
          This is the definitive <strong className="text-zinc-200">best ranking AI</strong> leaderboard.
        </p>
        <p className="text-zinc-400 text-sm leading-relaxed mb-3">
          Unlike marketing benchmarks or synthetic tests, our <strong className="text-zinc-200">AI model rankings</strong> reflect
          how models actually perform when judged by real people. Each model earns an S/A/B/C/D tier
          based on its ELO score percentile: <strong className="text-zinc-200">S Tier</strong> (top 5%),
          <strong className="text-zinc-200">A Tier</strong> (top 20%),
          <strong className="text-zinc-200">B Tier</strong> (top 50%),
          <strong className="text-zinc-200">C Tier</strong> (top 80%), and
          <strong className="text-zinc-200">D Tier</strong> (bottom 20%). The
          <strong className="text-zinc-200"> best ranking AI</strong> models consistently sit at the
          top of our S Tier, representing the absolute best in each category. Rankings are updated
          weekly from the latest Arena AI and OpenRouter data.
        </p>
        <p className="text-zinc-400 text-sm leading-relaxed mb-3">
          Browse our <strong className="text-zinc-200">AI model tier list</strong> by category to find
          the best model for your specific needs. Whether you are a developer evaluating coding
          assistants, a researcher comparing reasoning capabilities, or a creator exploring image
          generation tools, our <strong className="text-zinc-200">best ranking AI</strong> tier lists
          help you make informed decisions. Each model page includes detailed specifications, pricing,
          context window size, and license type so you can compare options side by side.
        </p>
        <p className="text-zinc-400 text-sm leading-relaxed">
          With <strong className="text-zinc-200">{models.length} models</strong> tracked across{" "}
          <strong className="text-zinc-200">{CATEGORIES.length} categories</strong> and{" "}
          <strong className="text-zinc-200">{topLabs.length}+ providers</strong>, this is the
          most up-to-date <strong className="text-zinc-200">best ranking AI</strong> leaderboard
          available. All tiers and ELO scores are calculated from Arena AI blind user votes. Check
          back every week as new models enter the arena and rankings evolve.
        </p>
        <p className="text-xs text-zinc-600 mt-4">
          Last updated: {getLastUpdated()} &mdash; Data refreshed weekly from Arena AI &amp; OpenRouter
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
      <h2 className="text-xl font-bold text-white mb-6">
        Frequently Asked Questions
      </h2>
      <div className="space-y-3">
        {faqData.map((faq, i) => (
          <details
            key={i}
            className="bg-zinc-900/50 border border-zinc-800 rounded-lg open:border-zinc-700 transition-colors group"
          >
            <summary className="px-5 py-4 text-sm font-medium text-white cursor-pointer hover:text-violet-300 transition-colors list-none flex items-center justify-between">
              <span>{faq.question}</span>
              <span className="text-zinc-500 text-xs group-open:rotate-45 transition-transform pl-2">+</span>
            </summary>
            <p className="px-5 pb-4 text-sm text-zinc-400 leading-relaxed border-t border-zinc-800 pt-3">
              {faq.answer(topGeneral?.name ?? "the current leader")}
            </p>
          </details>
        ))}
      </div>
    </section>
    </>
  );
}
