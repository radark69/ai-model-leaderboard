import type { Metadata } from "next"
import { getModels } from "@/lib/models"
import CompareForm from "@/components/CompareForm"

export const metadata: Metadata = {
  title: "Compare AI Models \u2014 AI Model Leaderboard",
  description:
    "Compare two AI models side by side. See pricing, context window, provider, and license at a glance.",
}

export default function ComparePage() {
  const models = getModels()
  return <CompareForm models={models} />
}
