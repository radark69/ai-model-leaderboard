import { Boxes } from "lucide-react"
import logoFiles from "@/lib/provider-logos.json"

const logos: Record<string, string> = logoFiles

export default function ProviderIcon({ provider, size = 20, modelName }: {
  provider: string
  size?: number
  modelName?: string
}) {
  const normalized = provider.replace(/^~/, "").toLowerCase()
  const family = modelName?.toLowerCase() ?? ""
  const logoKey = normalized === "google" && family.includes("gemini") ? "gemini"
    : normalized === "anthropic" && family.includes("claude") ? "claude"
    : normalized === "x-ai" && family.includes("grok") ? "grok"
    : normalized
  const logo = logos[logoKey]
  return <span className="provider-logo" data-provider={normalized} style={{width:size,height:size}} title={logo ? `${logoKey} logo` : `${provider} — logo unavailable`} aria-hidden="true">
    {logo ? <img src={`/logos/${logo}`} alt="" width={size} height={size} loading="lazy" decoding="async" />
      : <Boxes size={Math.max(12, size * .7)} strokeWidth={1.4} />}
  </span>
}
