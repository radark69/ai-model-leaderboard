import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About AI Model Tier List",
  description:
    "AI Model Tier List ranks the best AI models by category using Arena AI ELO scores. Learn how our tier system works and why we built this leaderboard.",
  keywords: [
    "about AI tier list", "AI model rankings", "how AI models are ranked",
    "Arena ELO explained", "AI leaderboard",
  ],
  alternates: {
    canonical: "https://bestrankingai.com/about",
  },
}

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-brand-ink mb-6">About AI Model Tier List</h1>

      <div className="space-y-6 text-brand-ink-muted text-sm leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-brand-ink mb-2">What We Do</h2>
          <p className="text-brand-ink-muted">
            AI Model Tier List is a community-driven ranking platform that evaluates and
            compares AI models across multiple categories. We aggregate ELO scores from
            Arena AI &mdash; where real users vote in blind comparisons &mdash; and present
            them in an easy-to-understand S/A/B/C/D tier system.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-brand-ink mb-2">Our Tier System</h2>
          <p className="text-brand-ink-muted">
            Each model receives a tier based on its ELO score percentile:
            <br /><strong className="text-brand-ink">S Tier</strong> &mdash; Top 5% of models
            <br /><strong className="text-brand-ink">A Tier</strong> &mdash; Top 20% (5-20%)
            <br /><strong className="text-brand-ink">B Tier</strong> &mdash; Top 50% (20-50%)
            <br /><strong className="text-brand-ink">C Tier</strong> &mdash; Top 80% (50-80%)
            <br /><strong className="text-brand-ink">D Tier</strong> &mdash; Bottom 20%
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-brand-ink mb-2">Categories</h2>
          <p className="text-brand-ink-muted">
            We track models across four categories: General (overall LLM quality), Coding
            (code generation &amp; problem solving), Image Generation (text-to-image), and
            Vision (multimodal image understanding). Each model may rank differently across
            categories based on its strengths.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-brand-ink mb-2">Data Updates</h2>
          <p className="text-brand-ink-muted">
            Rankings are updated weekly from Arena AI and OpenRouter APIs. New models are
            added automatically as they appear in the Arena leaderboard. The site is
            statically built and deployed fresh each week with the latest data.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-brand-ink mb-2">Why We Built This</h2>
          <p className="text-brand-ink-muted">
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
