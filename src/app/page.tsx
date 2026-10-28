import type { Metadata } from "next"
import { getModels } from "@/lib/models"
import Leaderboard from "@/components/Leaderboard"
import AdSense from "@/components/AdSense"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"

export const metadata: Metadata = {
  title: "Best Ranking AI Models \u2014 Tier List & Leaderboard 2026",
  description:
    "Find the best ranking AI models in our tier list. Compare top AI models by community ELO scores across general, coding, image generation & vision.",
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
  const leader = [...models].filter(m => m.tiers.general).sort((a,b) => (b.tiers.general?.score ?? 0) - (a.tiers.general?.score ?? 0))[0]
  return <>
    <Leaderboard models={models} />
    <section className="faq-section page-width">
      <div><span className="eyebrow">THE DETAILS</span><h2>A little more clarity.</h2><p>Understand the scores behind your next choice.</p><a href="/how-it-works" className="text-link">Explore our methodology →</a></div>
      <Accordion type="single" collapsible className="space-y-3">
        {faqData.map((faq, i) => <AccordionItem key={i} value={`faq-${i}`}><AccordionTrigger>{faq.question}</AccordionTrigger><AccordionContent>{faq.answer(leader?.name ?? "the current leader")}</AccordionContent></AccordionItem>)}
      </Accordion>
    </section>
    <AdSense slot="1234567892" layout="horizontal" className="mx-auto my-6" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"FAQPage",mainEntity:faqData.map(f=>({"@type":"Question",name:f.question,acceptedAnswer:{"@type":"Answer",text:f.answer(leader?.name ?? "the current leader")}}))})}} />
  </>
}
