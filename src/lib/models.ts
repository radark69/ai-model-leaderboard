import fs from "fs"
import path from "path"

export interface Model {
  slug: string
  name: string
  provider: string
  context_window: number
  input_price: number
  output_price: number
  license: string
}

const dataPath = path.join(process.cwd(), "public", "data", "models.json")

export function getModels(): Model[] {
  const raw = fs.readFileSync(dataPath, "utf-8")
  return JSON.parse(raw)
}

export function getModelBySlug(slug: string): Model | undefined {
  return getModels().find((m) => m.slug === slug)
}
