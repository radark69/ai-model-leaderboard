import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

// Brand-themed button. Accessible focus ring, consistent sizing.
// Export `buttonVariants` so <Link>/<a> can share the same styles.
export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-button text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/60 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-canvas disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-terracotta text-white hover:bg-terracotta-dark hover:shadow-glow",
        secondary:
          "bg-brand-surface-elevated border border-brand-hairline text-brand-ink hover:border-terracotta/40 hover:shadow-card-hover",
        outline:
          "border border-brand-hairline text-brand-ink-muted hover:text-brand-ink hover:border-terracotta/50",
        ghost: "text-brand-ink-muted hover:text-brand-ink hover:bg-brand-surface-elevated",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        default: "h-10 px-5",
        lg: "h-11 px-6",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />
}
