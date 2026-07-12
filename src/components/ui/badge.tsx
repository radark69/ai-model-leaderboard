import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

// Single source of truth for tier colors across the whole site.
// (Previously HomeCards and the model page defined these differently.)
export const badgeVariants = cva(
  "inline-flex items-center justify-center rounded border font-bold tabular-nums",
  {
    variants: {
      variant: {
        S: "bg-amber-500/15 text-amber-300 border-amber-500/30",
        A: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
        B: "bg-sky-500/15 text-sky-300 border-sky-500/30",
        C: "bg-zinc-500/15 text-zinc-300 border-zinc-500/30",
        D: "bg-rose-500/15 text-rose-300 border-rose-500/30",
        neutral: "bg-brand-surface-elevated text-brand-ink-muted border-brand-hairline",
      },
      size: {
        sm: "px-1.5 py-0.5 text-[10px]",
        default: "px-2 py-0.5 text-xs",
        lg: "px-3 py-1 text-xs",
      },
    },
    defaultVariants: { variant: "neutral", size: "default" },
  },
)

type Tier = "S" | "A" | "B" | "C" | "D"
export function tierVariant(tier: string): "S" | "A" | "B" | "C" | "D" | "neutral" {
  return (["S", "A", "B", "C", "D"] as Tier[]).includes(tier as Tier)
    ? (tier as Tier)
    : "neutral"
}

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, size }), className)} {...props} />
}
