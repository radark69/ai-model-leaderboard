const PROVIDER_COLORS: Record<string, string> = {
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
  const color = PROVIDER_COLORS[provider] ?? "#52525b"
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
