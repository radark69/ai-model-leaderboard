import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "ELO Scores & AI Rankings Made Simple",
  description:
    "Learn how AI model rankings work using the ELO system. Understand blind pairwise comparisons, Arena AI methodology, and how our S/A/B/C/D tier system translates community preferences into clear rankings.",
  keywords: [
    "ELO score AI", "AI model ranking methodology", "Arena AI explained",
    "how AI rankings work", "LLM benchmark explained", "pairwise comparison AI",
  ],
  alternates: {
    canonical: "https://bestrankingai.com/blog/how-ai-model-rankings-work",
  },
}

export default function BlogPost() {
  const BASE = "https://bestrankingai.com"

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${BASE}/blog` },
      { "@type": "ListItem", position: 3, name: "How AI Model Rankings Work: A Guide to ELO Scores", item: `${BASE}/blog/how-ai-model-rankings-work` },
    ],
  }

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "How AI Model Rankings Work: A Guide to ELO Scores",
    mainEntityOfPage: "https://bestrankingai.com/blog/how-ai-model-rankings-work",
    image: "https://bestrankingai.com/og-image.png",
    datePublished: "2026-06-15",
    dateModified: "2026-06-15",
    author: {
      "@type": "Organization",
      name: "AI Model Tier List Team",
      url: "https://bestrankingai.com/about",
    },
    publisher: {
      "@type": "Organization",
      name: "AI Model Tier List",
      url: "https://bestrankingai.com",
    },
    description: "Learn how AI model rankings work using the ELO system. Understand blind pairwise comparisons and Arena AI methodology.",
  }

  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <div className="mb-8">
        <Link href="/blog" className="text-sm text-violet-400 hover:text-violet-300 transition-colors mb-4 inline-block">
          &larr; Back to Blog
        </Link>
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-3">
          How AI Model Rankings Work: A Guide to ELO Scores
        </h1>
        <div className="flex items-center gap-3 text-sm text-zinc-500">
          <span>June 15, 2026</span>
          <span className="w-1 h-1 rounded-full bg-zinc-700" />
          <span>6 min read</span>
        </div>
        <p className="text-xs text-zinc-600 mt-2">By AI Model Tier List Team</p>
      </div>

      <div className="prose prose-invert max-w-none text-zinc-300 text-sm leading-relaxed space-y-5">
        <section>
          <h2 className="text-lg font-semibold text-white mb-3">Understanding ELO in AI Rankings</h2>
          <p>
            The ELO rating system, originally developed for chess, has become the gold standard for ranking AI
            models. In the context of AI evaluation, ELO provides a statistical method for calculating the relative
            skill level of different models based on head-to-head comparisons. The system works by assigning each
            model a numerical score, and after each comparison, points are transferred between models based on the
            outcome versus the expected outcome.
          </p>
          <p>
            When a model with a lower ELO score defeats a higher-ranked model, it gains more points than it would
            by defeating a similarly ranked opponent. This makes ELO particularly effective at surfacing
            underdog models that may be unexpectedly good, while ensuring that consistent top performers maintain
            their position at the top of the leaderboard.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white mb-3">Blind Pairwise Comparisons</h2>
          <p>
            Arena AI (formerly LMSYS Chatbot Arena) collects rankings through blind pairwise comparisons.
            Here is how the process works: a user submits a prompt, and two anonymous AI models generate
            responses. The user sees both responses side by side without knowing which model produced which
            response. They then vote for the better response based on quality, accuracy, and usefulness.
          </p>
          <p>
            This blind methodology eliminates brand bias, marketing influence, and preconceptions about model
            capabilities. A user cannot favor a model because they heard it was good, or penalize a model
            because of its pricing or provider. The only thing that matters is the quality of the response
            they see. This is why Arena AI is widely regarded as the most unbiased public benchmark for LLM
            quality assessment.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white mb-3">The S/A/B/C/D Tier System</h2>
          <p>
            Our tier system translates raw ELO scores into intuitive S/A/B/C/D classifications. Each tier
            represents a percentile range of the overall model population, making it easy to understand how
            models compare at a glance. The tier boundaries are recalculated weekly as new data arrives,
            ensuring they accurately reflect the current distribution of model quality.
          </p>
          <p>
            <strong className="text-zinc-200">S Tier</strong> represents the top 5% of models. These are
            the absolute best performers across all providers and categories, representing the cutting edge
            of AI capability. <strong className="text-zinc-200">A Tier</strong> covers the next 15% (top
            5-20%), representing excellent models that are competitive with S Tier in many scenarios.
            <strong className="text-zinc-200">B Tier</strong> covers the top 20-50% percentiles, representing
            solid, reliable models suitable for most production use cases.
            <strong className="text-zinc-200">C Tier</strong> covers the top 50-80% range, representing
            capable models that may have specific limitations, while
            <strong className="text-zinc-200"> D Tier</strong> represents the bottom 20%, typically older or
            smaller models that struggle to compete with modern alternatives.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white mb-3">Category-Specific Rankings</h2>
          <p>
            A model that excels at coding may perform differently on creative writing tasks. This is why we
            track models across five distinct categories: General (overall LLM quality), Coding (code
            generation and problem solving), Image Generation (text-to-image quality), Reasoning (math,
            logic, and complex reasoning), and Creative Writing (creative and long-form writing).
          </p>
          <p>
            Each category has its own ELO rankings derived from category-specific Arena AI comparisons.
            When users vote on the Arena AI platform, their comparisons are tagged with the category of the
            prompt. A math problem comparison contributes to the reasoning rankings, while a code generation
            prompt contributes to the coding rankings. This allows us to provide nuanced, category-specific
            tier lists that reflect a model's true strengths and weaknesses.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white mb-3">How Rankings Are Updated</h2>
          <p>
            Our rankings are refreshed weekly from Arena AI and OpenRouter APIs. The update process pulls
            the latest ELO scores, model additions, and pricing changes, then rebuilds the entire site
            with current data. Major model releases, such as new versions from Anthropic, OpenAI, Google,
            or Meta, typically cause significant shifts in the rankings as they enter the Arena and
            accumulate comparison votes.
          </p>
          <p>
            Because ELO requires a minimum number of comparisons to produce statistically significant
            scores, newly released models may take a few days to appear in our rankings. Once they have
            enough votes, they are automatically included in the next weekly update. This ensures that
            all ranked models have sufficient data to support their tier placement.
          </p>
        </section>
      </div>
    </article>
  )
}
