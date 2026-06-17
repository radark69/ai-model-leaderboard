const DOMAIN_MAP: Record<string, string> = {
  openai: "openai.com",
  anthropic: "anthropic.com",
  google: "google.com",
  "meta-llama": "meta.com",
  deepseek: "deepseek.com",
  mistralai: "mistral.ai",
  cohere: "cohere.com",
  perplexity: "perplexity.ai",
  "x-ai": "x.ai",
  microsoft: "microsoft.com",
  amazon: "amazon.com",
  nvidia: "nvidia.com",
  "ibm-granite": "ibm.com",
  ai21: "ai21.com",
  writer: "writer.com",
  upstage: "upstage.ai",
  qwen: "alibaba.com",
  minimax: "minimax.com",
  moonshotai: "moonshot.ai",
  baidu: "baidu.com",
  tencent: "tencent.com",
  bytedance: "bytedance.com",
  "bytedance-seed": "bytedance.com",
  "z-ai": "z.ai",
  stepfun: "stepfun.com",
  inflection: "inflection.ai",
  liquid: "liquid.ai",
  nousresearch: "nousresearch.com",
  rekaai: "reka.ai",
  allenai: "allenai.org",
  "prime-intellect": "primeintellect.ai",
  togetherai: "together.ai",
  essentialai: "essential.ai",
  poolside: "poolside.ai",
  aionlabs: "aionlabs.com",
  relace: "relace.ai",
}

const FALLBACK_COLORS: Record<string, string> = {
  openai: "#10a37f",
  anthropic: "#d97706",
  google: "#4285f4",
  "meta-llama": "#0866ff",
  deepseek: "#4f46e5",
  mistralai: "#f97316",
  cohere: "#d946ef",
  perplexity: "#06b6d4",
  "x-ai": "#000000",
  microsoft: "#00a4ef",
  amazon: "#ff9900",
  nvidia: "#76b900",
  "ibm-granite": "#003bdf",
  ai21: "#f472b6",
  writer: "#8b5cf6",
  upstage: "#14b8a6",
  qwen: "#0ea5e9",
  minimax: "#f43f5e",
  moonshotai: "#8b5cf6",
  baidu: "#2932e1",
  tencent: "#0052d9",
  bytedance: "#0052ff",
  "z-ai": "#000000",
}

function getInitial(provider: string) {
  const cleaned = provider.replace(/^~/, "")
  const parts = cleaned.split(/[-\s]/)
  return parts
    .map((p) => p[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

export default function ProviderIcon({
  provider,
  size = 20,
}: {
  provider: string
  size?: number
}) {
  const domain = DOMAIN_MAP[provider]

  if (domain) {
    return (
      <img
        src={`https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=http://${domain}&size=64`}
        alt=""
        width={size}
        height={size}
        className="shrink-0 rounded-full bg-zinc-800"
        loading="lazy"
      />
    )
  }

  const color = FALLBACK_COLORS[provider] ?? "#52525b"
  const initial = getInitial(provider)
  const fontSize = size * 0.4

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      className="shrink-0 rounded-full"
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="10" fill={color} />
      <text
        x="10"
        y="10"
        textAnchor="middle"
        dominantBaseline="central"
        fill="white"
        fontSize={fontSize}
        fontWeight={700}
        fontFamily="Inter, system-ui, sans-serif"
      >
        {initial}
      </text>
    </svg>
  )
}
