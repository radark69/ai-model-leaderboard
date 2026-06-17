import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Learn about AI model rankings, ELO scores, and how to choose the best LLM for your needs. In-depth guides and analysis of the AI model landscape.",
  keywords: [
    "AI blog", "LLM guide", "AI model comparison", "ELO explained",
    "choose AI model", "AI model ranking blog", "best LLM guide",
  ],
  openGraph: {
    title: "Blog \u2014 AI Model Tier List",
    description: "Guides and analysis on AI model rankings and how to choose the right LLM.",
  },
}

const posts = [
  {
    slug: "how-ai-model-rankings-work",
    title: "How AI Model Rankings Work: A Complete Guide to ELO Scores",
    excerpt:
      "Learn how ELO scores power AI model rankings, how blind pairwise comparisons work, and why Arena AI is the most trusted benchmark for LLM quality.",
    date: "June 15, 2026",
    readTime: "6 min read",
  },
  {
    slug: "best-ai-models-for-coding-2026",
    title: "The Best AI Models for Coding in 2026",
    excerpt:
      "A comprehensive comparison of AI coding assistants ranked by community preference. Find out which models excel at code generation, debugging, and software development.",
    date: "June 14, 2026",
    readTime: "7 min read",
  },
  {
    slug: "choosing-right-llm-developers-guide",
    title: "Choosing the Right LLM: A Developer's Guide",
    excerpt:
      "A practical guide for developers evaluating AI models. Compare pricing, context windows, licensing, and performance across the top LLMs available today.",
    date: "June 13, 2026",
    readTime: "5 min read",
  },
]

export default function BlogPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-white mb-2">Blog</h1>
      <p className="text-zinc-400 text-sm mb-10">
        Guides, analysis, and insights about AI model rankings and how to choose the right LLM for your needs.
      </p>

      <div className="space-y-6">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="block bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 hover:border-zinc-600 transition-colors"
          >
            <h2 className="text-lg font-semibold text-white mb-2 hover:text-violet-300 transition-colors">
              {post.title}
            </h2>
            <p className="text-zinc-400 text-sm leading-relaxed mb-3">
              {post.excerpt}
            </p>
            <div className="flex items-center gap-3 text-xs text-zinc-500">
              <span>{post.date}</span>
              <span className="w-1 h-1 rounded-full bg-zinc-700" />
              <span>{post.readTime}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
