import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About Us",
  description:
    "AI Model Tier List ranks the best AI models by category using Arena AI ELO scores. Learn how our tier system works and why we built this leaderboard.",
  keywords: [
    "about AI tier list", "AI model rankings", "how AI models are ranked",
    "Arena ELO explained", "AI leaderboard",
  ],
  openGraph: {
    title: "About Us \u2014 AI Model Tier List",
    description: "Learn how AI Model Tier List ranks the best AI models using Arena ELO scores.",
  },
}

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-white mb-6">About AI Model Tier List</h1>

      <div className="space-y-6 text-zinc-300 text-sm leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-white mb-2">What We Do</h2>
          <p className="text-zinc-400">
            AI Model Tier List is a community-driven ranking platform that evaluates and
            compares AI models across multiple categories. We aggregate ELO scores from
            Arena AI &mdash; where real users vote in blind comparisons &mdash; and present
            them in an easy-to-understand S/A/B/C/D tier system.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white mb-2">Our Tier System</h2>
          <p className="text-zinc-400">
            Each model receives a tier based on its ELO score percentile:
            <br /><strong className="text-white">S Tier</strong> &mdash; Top 5% of models
            <br /><strong className="text-white">A Tier</strong> &mdash; Top 20% (5-20%)
            <br /><strong className="text-white">B Tier</strong> &mdash; Top 50% (20-50%)
            <br /><strong className="text-white">C Tier</strong> &mdash; Top 80% (50-80%)
            <br /><strong className="text-white">D Tier</strong> &mdash; Bottom 20%
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white mb-2">Categories</h2>
          <p className="text-zinc-400">
            We track models across five categories: General (overall LLM quality), Coding
            (code generation &amp; problem solving), Image Generation (text-to-image),
            Reasoning (math, logic &amp; complex reasoning), and Creative Writing. Each
            model may rank differently across categories based on its strengths.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white mb-2">Data Updates</h2>
          <p className="text-zinc-400">
            Rankings are updated weekly from Arena AI and OpenRouter APIs. New models are
            added automatically as they appear in the Arena leaderboard. The site is
            statically built and deployed fresh each week with the latest data.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white mb-2">Why We Built This</h2>
          <p className="text-zinc-400">
            With hundreds of AI models available, choosing the right one is overwhelming.
            We built this site to provide a clear, unbiased view of model quality based
            on real user preferences rather than marketing claims. Our goal is to help
            developers, researchers, and AI enthusiasts make informed decisions.
          </p>
        </section>
      </div>
    </div>
  )
}
