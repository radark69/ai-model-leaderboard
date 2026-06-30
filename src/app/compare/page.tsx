import type { Metadata } from "next"
import { getModels } from "@/lib/models"
import CompareForm from "@/components/CompareForm"

export const metadata: Metadata = {
  title: "Compare AI Models & Rankings",
  description:
    "Compare two AI models side by side. See ELO scores, pricing, context window, provider, and license at a glance.",
  keywords: [
    "compare AI models", "AI model comparison", "side by side AI", "model vs model",
    "AI benchmark comparison", "which AI model is better",
  ],
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: "https://bestrankingai.com/compare",
  },
}

export default function ComparePage() {
  const models = getModels()
  return <CompareForm models={models} />
}
