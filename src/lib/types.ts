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
}

export const CATEGORIES: CategoryDef[] = [
  { id: "general", label: "General", desc: "Overall LLM quality (Arena ELO)" },
  { id: "coding", label: "Coding", desc: "Code generation & problem solving" },
  { id: "image", label: "Image Generation", desc: "Text-to-image quality" },
  { id: "reasoning", label: "Reasoning", desc: "Math, logic & complex reasoning" },
  { id: "writing", label: "Creative Writing", desc: "Creative & long-form writing" },
]
