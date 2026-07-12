export interface TierInfo {
  tier: string
  score: number
  rank: number
}

export interface Model {
  slug: string
  name: string
  provider: string
  context_window: number
  input_price: number
  output_price: number
  license: string
  tiers: Record<string, TierInfo | null>
}

export interface CategoryDef {
  id: string
  label: string
  desc: string
  intro: string
}

export const CATEGORIES: CategoryDef[] = [
  {
    id: "general",
    label: "General",
    desc: "Overall LLM quality (Arena ELO)",
    intro:
      "General models are judged across all prompt types — everyday Q&A, analysis, explanation, summarization, and general knowledge. This is the broadest measure of overall LLM quality, and it closely tracks how a model performs on reasoning- and writing-heavy prompts too.",
  },
  {
    id: "coding",
    label: "Coding",
    desc: "Code generation & problem solving",
    intro:
      "Coding models are evaluated on their ability to generate correct, efficient, well-structured code across many languages — from a single function to complex algorithms and multi-file refactors.",
  },
  {
    id: "image",
    label: "Image Generation",
    desc: "Text-to-image quality",
    intro:
      "Image models are ranked on image quality, prompt adherence, stylistic range, and generation speed, across prompts from photorealistic scenes to illustration and design.",
  },
  {
    id: "vision",
    label: "Vision",
    desc: "Multimodal image understanding",
    intro:
      "Vision models are ranked on how well they understand images — reading charts and documents, describing scenes, answering questions about a picture, and reasoning over visual detail. This measures image understanding, not image generation.",
  },
]
