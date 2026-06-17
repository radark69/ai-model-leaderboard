import type { Metadata } from "next"
import { getModels } from "@/lib/models"
import CompareForm from "@/components/CompareForm"

export const metadata: Metadata = {
  title: "Compare AI Models \u2014 Side by Side Comparison",
  description:
    "Compare two AI models side by side. See ELO scores, pricing, context window, provider, and license at a glance. Find out which AI model performs better across categories.",
  keywords: [
    "compare AI models", "AI model comparison", "side by side AI", "model vs model",
    "AI benchmark comparison", "which AI model is better",
  ],
  openGraph: {
    title: "Compare AI Models \u2014 Side by Side",
    description: "Compare pricing, ELO scores, context windows, and more between any two AI models.",
  },
}

export default function ComparePage() {
  const models = getModels()
  return <CompareForm models={models} />
}
