import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const OUT = path.join(__dirname, "..", "public", "data", "models.json")

const ARENA_BASE = "https://api.wulong.dev/arena-ai-leaderboards/v1/leaderboard"
// Only categories with a distinct real Arena leaderboard. (No reasoning/writing
// leaderboard exists upstream — those pages 301-redirect to /tier/general.)
const CATEGORIES = ["general", "coding", "image", "vision"]
const ARENA_NAMES = { general: "text", coding: "code", image: "text-to-image", vision: "vision" }

const OPEN_PREFIXES = [
  "meta-llama", "mistralai", "cognitivecomputations",
  "google/gemma", "qwen", "deepseek", "01-ai",
  "huggingface", "nvidia", "upstage", "stabilityai",
  "allenai", "teknium", "snowflake", "microsoft/phi",
  "microsoft/wizard", "CohereForAI", "openchat",
]

// Manual overrides for models where fuzzy matching fails
const MANUAL_MATCH = {
  // OpenRouter ID prefix -> Arena model name (exact)
  "anthropic/claude-opus-4.6": "claude-opus-4-6",
  "anthropic/claude-opus-4.6-fast": "claude-opus-4-6",
  "anthropic/claude-opus-4.7": "claude-opus-4-7",
  "anthropic/claude-opus-4.7-fast": "claude-opus-4-7",
  "anthropic/claude-opus-4.8": "claude-opus-4-8",
  "anthropic/claude-opus-4.8-fast": "claude-opus-4-8",
  "anthropic/claude-sonnet-4.6": "claude-sonnet-4-6",
  "anthropic/claude-sonnet-4.5": "claude-sonnet-4-5",
}

// Proprietary, API-only model lines from providers that ALSO ship open weights.
// Without this, e.g. "qwen/qwen-max" (closed) would be misread as open-weights.
const CLOSED_MARKERS = [
  /qwen[.\d-]*-?(max|plus|turbo|flash)/i, // Qwen Max/Plus/Turbo/Flash are closed
  /qwen-vl-(max|plus)/i,
  /deepseek[.\d-]*-?(pro)/i,               // DeepSeek "Pro" tiers are commercial API-only
]

function inferLicense(slug) {
  const lower = slug.toLowerCase()
  for (const prefix of OPEN_PREFIXES) {
    if (lower.startsWith(prefix.toLowerCase())) {
      // Provider generally ships open weights, but this specific line may be closed.
      if (CLOSED_MARKERS.some((re) => re.test(lower))) return "closed"
      return "open"
    }
  }
  return "closed"
}

function normalize(s) {
  return s.toLowerCase().replace(/[^a-z0-9.-]/g, "")
}

function cleanArenaName(name) {
  return name.replace(/\(.*?\)/g, "").replace(/\[.*?\]/g, "").trim()
}

function matchModel(orId, arenaModels) {
  // Check manual overrides first
  for (const [prefix, arenaName] of Object.entries(MANUAL_MATCH)) {
    if (orId.startsWith(prefix)) {
      const match = arenaModels.find((m) => m.model === arenaName)
      if (match) return match
    }
  }

  const shortName = orId.split("/").pop() || ""
  const shortNorm = normalize(shortName)

  let best = null
  let bestScore = 0

  for (const am of arenaModels) {
    const clean = cleanArenaName(am.model)
    const amNorm = normalize(clean)

    let score = 0
    if (amNorm === shortNorm) score = 5
    else if (amNorm.startsWith(shortNorm)) score = 4
    else if (shortNorm.startsWith(amNorm)) score = 4
    else if (amNorm.includes(shortNorm)) score = 3
    else if (shortNorm.includes(amNorm)) score = 2

    if (score > bestScore) {
      bestScore = score
      best = am
    }
  }

  return best
}

function assignTier(rank, total) {
  const pct = rank / total
  if (pct <= 0.05) return "S"
  if (pct <= 0.2) return "A"
  if (pct <= 0.5) return "B"
  if (pct <= 0.8) return "C"
  return "D"
}

async function fetchArena(name) {
  const url = `${ARENA_BASE}?name=${name}`
  console.log(`  Fetching arena/${name}...`)
  const res = await fetch(url, { headers: { "User-Agent": "ai-model-leaderboard/1.0" } })
  if (!res.ok) throw new Error(`Arena ${name} HTTP ${res.status}`)
  const json = await res.json()
  console.log(`    Got ${json.models.length} models`)
  return json.models
}

async function main() {
  console.log("1. Fetching models from OpenRouter API...")
  const orRes = await fetch("https://openrouter.ai/api/v1/models", {
    headers: { "User-Agent": "ai-model-leaderboard/1.0" },
  })
  if (!orRes.ok) throw new Error(`OpenRouter HTTP ${orRes.status}`)
  const orJson = await orRes.json()
  console.log(`   Got ${orJson.data.length} models`)

  console.log("2. Fetching Arena AI leaderboards...")
  const arenaData = {}
  for (const [, arenaName] of Object.entries(ARENA_NAMES)) {
    if (!arenaData[arenaName]) {
      arenaData[arenaName] = await fetchArena(arenaName)
    }
  }

  console.log("3. Computing tiers per category...")
  const categoryScores = {}
  for (const cat of CATEGORIES) {
    const arenaName = ARENA_NAMES[cat]
    const models = arenaData[arenaName]
    const sorted = [...models].sort((a, b) => (b.score || 0) - (a.score || 0))
    categoryScores[cat] = sorted.map((m, i) => ({
      model: m.model,
      vendor: m.vendor,
      score: m.score,
      rank: i + 1,
      tier: assignTier(i + 1, sorted.length),
    }))
  }

  console.log("4. Matching OpenRouter models to Arena rankings...")
  let matchedCount = 0
  const models = orJson.data.map((m) => {
    const slug = m.id.replace(/\//g, "--")
    const provider = (m.id.split("/")[0] || "unknown").toLowerCase()

    const tiers = {}
    for (const cat of CATEGORIES) {
      const arenaName = ARENA_NAMES[cat]
      const arenaModels = arenaData[arenaName]
      const match = matchModel(m.id, arenaModels)
      if (match) {
        const cs = categoryScores[cat].find((c) => c.model === match.model)
        if (cs) {
          tiers[cat] = { tier: cs.tier, score: cs.score, rank: cs.rank }
          if (cat === "general") matchedCount++
        } else {
          tiers[cat] = null
        }
      } else {
        tiers[cat] = null
      }
    }

    return {
      slug,
      name: m.name || m.id,
      provider,
      context_window: m.context_length ?? 0,
      input_price: parseFloat(m.pricing?.prompt) || 0,
      output_price: parseFloat(m.pricing?.completion) || 0,
      license: inferLicense(m.id),
      tiers,
    }
  })

  models.sort((a, b) => {
    const aRank = a.tiers.general?.rank ?? 999
    const bRank = b.tiers.general?.rank ?? 999
    return aRank - bRank
  })

  fs.mkdirSync(path.dirname(OUT), { recursive: true })
  fs.writeFileSync(OUT, JSON.stringify(models, null, 2))

  const ranked = models.filter((m) => m.tiers.general)
  console.log(`\nDone. Wrote ${models.length} models (${ranked.length} ranked in general) to ${OUT}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
