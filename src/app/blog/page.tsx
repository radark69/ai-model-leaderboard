import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "AI Model Rankings Blog",
  description:
    "Learn about AI model rankings, ELO scores, and how to choose the best LLM. In-depth guides on the best ranking AI models in 2026.",
  keywords: [
    "best ranking ai", "AI blog", "LLM guide", "AI model comparison",
    "ELO explained", "choose AI model", "AI model ranking blog",
    "AI leaderboard guide", "best LLM guide",
  ],
  alternates: {
    canonical: "https://bestrankingai.com/blog",
  },
}

const posts = [
  {
    slug: "chatgpt-vs-claude-vs-gemini-2026",
    title: "ChatGPT vs Claude vs Gemini: Which AI Is Best in 2026",
    excerpt:
      "A data-driven comparison of ChatGPT, Claude, and Gemini using Arena AI ELO rankings. See which model wins on reasoning, writing, coding, and everyday use.",
    date: "August 10, 2026",
    readTime: "7 min read",
  },
  {
    slug: "best-ai-image-generators-2026",
    title: "Best AI Image Generators Ranked for 2026",
    excerpt:
      "Compare the best AI image generators of 2026 by Arena ELO score. See which text-to-image models lead on photorealism, prompt adherence, and style range.",
    date: "August 8, 2026",
    readTime: "6 min read",
  },
  {
    slug: "best-free-ai-models-2026",
    title: "Best Free AI Models You Can Use in 2026",
    excerpt:
      "The best free AI models in 2026, ranked by Arena ELO score. Compare free-tier chatbots and open-weight models you can use without paying.",
    date: "August 6, 2026",
    readTime: "6 min read",
  },
  {
    slug: "best-ai-models-vision-multimodal-2026",
    title: "Best AI Models for Vision & Multimodal Tasks in 2026",
    excerpt:
      "Which AI models understand images best in 2026? Compare vision and multimodal AI by Arena ELO score for document reading, chart analysis, and visual Q&A.",
    date: "August 4, 2026",
    readTime: "6 min read",
  },
  {
    slug: "best-ranking-ai-models-2026",
    title: "Best AI Models 2026: Rankings & Tier List",
    excerpt:
      "Find the best ranking AI models of 2026 in our comprehensive leaderboard. Compare top LLMs, image generators, and coding assistants by ELO scores.",
    date: "June 18, 2026",
    readTime: "6 min read",
  },
  {
    slug: "ai-model-leaderboard-guide",
    title: "Read AI Rankings & Pick the Best LLM",
    excerpt:
      "Learn how to read an AI model leaderboard and use tier rankings to choose the best LLM for your needs in 2026.",
    date: "June 18, 2026",
    readTime: "5 min read",
  },
  {
    slug: "how-ai-model-rankings-work",
    title: "ELO Scores & AI Rankings Made Simple",
    excerpt:
      "Learn how ELO scores power AI model rankings, how blind pairwise comparisons work, and why Arena AI is the most trusted benchmark for LLM quality.",
    date: "June 15, 2026",
    readTime: "6 min read",
  },
  {
    slug: "best-ai-models-for-coding-2026",
    title: "Best AI Coding Assistants Ranked for 2026",
    excerpt:
      "A comprehensive comparison of AI coding assistants ranked by community preference. Find out which models excel at code generation, debugging, and software development.",
    date: "June 14, 2026",
    readTime: "7 min read",
  },
  {
    slug: "choosing-right-llm-developers-guide",
    title: "LLM Selection Guide for Developers",
    excerpt:
      "A practical guide for developers evaluating AI models. Compare pricing, context windows, licensing, and performance across the top LLMs available today.",
    date: "June 13, 2026",
    readTime: "5 min read",
  },
]

export default function BlogPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-brand-ink mb-2">Blog</h1>
      <p className="text-brand-ink-muted text-sm mb-10">
        Guides, analysis, and insights about AI model rankings and how to choose the right LLM for your needs.
      </p>

      <div className="space-y-6">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="block bg-brand-surface/50 border border-brand-hairline rounded-xl p-6 hover:border-brand-hairline-strong transition-colors"
          >
            <h2 className="text-lg font-semibold text-brand-ink mb-2 hover:text-terracotta-light transition-colors">
              {post.title}
            </h2>
            <p className="text-brand-ink-muted text-sm leading-relaxed mb-3">
              {post.excerpt}
            </p>
            <div className="flex items-center gap-3 text-xs text-brand-ink-subtle">
              <span>{post.date}</span>
              <span className="w-1 h-1 rounded-full bg-brand-hairline-strong" />
              <span>{post.readTime}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
