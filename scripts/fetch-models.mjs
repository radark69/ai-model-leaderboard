import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const OUT = path.join(__dirname, "..", "public", "data", "models.json")

const OPEN_PREFIXES = [
  "meta-llama", "mistralai", "cognitivecomputations",
  "google/gemma", "qwen", "deepseek", "01-ai",
  "huggingface", "nvidia", "upstage", "stabilityai",
  "allenai", "teknium", "snowflake", "microsoft/phi",
  "microsoft/wizard", "CohereForAI", "openchat",
]

function inferLicense(slug) {
  const lower = slug.toLowerCase()
  for (const prefix of OPEN_PREFIXES) {
    if (lower.startsWith(prefix.toLowerCase())) return "open"
  }
  return "closed"
}

async function main() {
  console.log("Fetching models from OpenRouter API...")

  const res = await fetch("https://openrouter.ai/api/v1/models", {
    headers: { "User-Agent": "ai-model-leaderboard/1.0" },
  })

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${res.statusText}`)
  }

  const json = await res.json()

  const models = json.data.map((m) => {
    const slug = m.id.replace(/\//g, "--")
    const provider = (m.id.split("/")[0] || "unknown").toLowerCase()
    return {
      slug,
      name: m.name || m.id,
      provider,
      context_window: m.context_length ?? 0,
      input_price: parseFloat(m.pricing?.prompt) || 0,
      output_price: parseFloat(m.pricing?.completion) || 0,
      license: inferLicense(m.id),
    }
  })

  models.sort((a, b) => {
    if (a.input_price !== b.input_price) return a.input_price - b.input_price
    return b.context_window - a.context_window
  })

  fs.mkdirSync(path.dirname(OUT), { recursive: true })
  fs.writeFileSync(OUT, JSON.stringify(models, null, 2))

  console.log(`Wrote ${models.length} models to ${OUT}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
