import type { Metadata } from "next"
import { getModels } from "@/lib/models"
import CompareForm from "@/components/CompareForm"

export const metadata: Metadata = {
  title: "Compare AI Models & Rankings",
  description:
    "Compare two AI models side by side. See ELO scores, pricing, context window, provider, and license at a glance. Find out which AI model performs better across categories.",
  keywords: [
    "compare AI models", "AI model comparison", "side by side AI", "model vs model",
    "AI benchmark comparison", "which AI model is better",
  ],
  alternates: {
    canonical: "https://bestrankingai.com/compare",
  },
}

export default function ComparePage() {
  const models = getModels()
  return <CompareForm models={models} />
}
