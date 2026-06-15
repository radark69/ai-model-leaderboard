import { getCategoryStats } from "@/lib/models"
import HomeCards from "@/components/HomeCards"

export default function Home() {
  const stats = getCategoryStats()
  const topGeneral = stats.find((s) => s.id === "general")?.topModel

  const faqData = [
    {
      question: "What is the best AI model overall?",
      answer: `The top-ranked model in our general AI tier list is ${topGeneral?.name || ""} with an ELO score from Arena AI blind user votes. Our S/A/B/C/D tier system ranks models from best to worst based on community preference. S tier represents the top 5% of all AI models.`,
    },
    {
      question: "How are AI models ranked in this tier list?",
      answer:
        "Models are ranked using ELO scores from Arena AI (formerly LMSYS Chatbot Arena), where real users vote in blind comparisons. S tier = top 5%, A tier = top 20%, B tier = top 50%, C tier = top 80%, D tier = bottom 20%. Data is fetched weekly from Arena AI and OpenRouter APIs and the rankings recalculated automatically.",
    },
    {
      question: "What is the best AI model for coding?",
      answer:
        "The coding tier list ranks AI coding assistants by ELO score. Each model earns an S/A/B/C/D tier based on its performance in blind code generation comparisons. Visit the coding tier page to see the full ranking of best AI models for programming and software development.",
    },
    {
      question: "Which AI model is best for image generation?",
      answer:
        "The image generation tier list ranks AI image models including GPT Image, Stable Diffusion, Flux, Midjourney, and others by community preference ELO scores. Check the image generation tier page for the latest rankings of the best AI image generators.",
    },
    {
      question: "How often is the AI model ranking updated?",
      answer:
        "New rankings are fetched every Monday from the Arena AI leaderboard and OpenRouter APIs. The site auto-deploys with the latest data, so tier lists are never more than a week old. Rankings shift as new models are released and existing models improve.",
    },
    {
      question: "What do S, A, B, C, and D tiers mean?",
      answer:
        "S tier = top 5% of models. A tier = next 15% (top 5-20%). B tier = next 30% (top 20-50%). C tier = next 30% (top 50-80%). D tier = bottom 20%. Tiers are recalculated each week as new Arena AI data arrives and model rankings shift.",
    },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqData.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
          }),
        }}
      />

      <section className="max-w-5xl mx-auto px-4 pt-12">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
          AI Model Tier List &mdash; Compare the Best AI Models
        </h1>
        <p className="text-zinc-300 text-sm md:text-base leading-relaxed mb-8">
          Looking for the best AI model? Our AI model tier list ranks the top
          language models and image generators by community preference. Updated
          weekly from Arena AI blind user votes, each model earns an S, A, B, C,
          or D tier based on ELO scores. S tier represents the top 5% &mdash; the
          absolute best AI models available today. Whether you need the best AI for
          coding, the top image generation model, or a general-purpose LLM, our
          AI model ranking helps you compare and choose.
        </p>
      </section>

      <HomeCards stats={stats} />

      <section className="max-w-5xl mx-auto px-4 pb-16">
        <h2 className="text-xl font-bold text-white mb-6">
            Frequently Asked Questions About AI Model Rankings
        </h2>
        <div className="space-y-3">
          {faqData.map((faq, i) => (
            <details
              key={i}
              className="bg-[#18181b] border border-zinc-800 rounded-lg open:border-zinc-700 transition-colors group"
            >
              <summary className="px-5 py-4 text-sm font-medium text-white cursor-pointer hover:text-indigo-300 transition-colors list-none flex items-center justify-between">
                <span>{faq.question}</span>
                <span className="text-zinc-500 text-xs group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="px-5 pb-4 text-sm text-zinc-400 leading-relaxed border-t border-zinc-800 pt-3">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}
