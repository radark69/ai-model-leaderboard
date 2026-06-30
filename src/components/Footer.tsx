import Link from "next/link"
import { CATEGORIES } from "@/lib/types"

export default function Footer() {
  return (
    <footer className="border-t border-brand-hairline/50 mt-auto bg-brand-surface">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-sm font-semibold text-brand-ink mb-3">Categories</h3>
            <ul className="space-y-2">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/tier/${cat.id}`}
                    className="text-sm text-brand-ink-muted hover:text-terracotta transition-colors"
                  >
                    {cat.label} Models
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-brand-ink mb-3">Tools</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/compare"
                  className="text-sm text-brand-ink-muted hover:text-terracotta transition-colors"
                >
                  Compare Models
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-sm text-brand-ink-muted hover:text-terracotta transition-colors"
                >
                  Latest Posts
                </Link>
              </li>
              <li>
                <Link
                  href="/how-it-works"
                  className="text-sm text-brand-ink-muted hover:text-terracotta transition-colors"
                >
                  How It Works
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-brand-ink mb-3">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-sm text-brand-ink-muted hover:text-terracotta transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-brand-ink-muted hover:text-terracotta transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-brand-ink mb-3">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy" className="text-sm text-brand-ink-muted hover:text-terracotta transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-sm text-brand-ink-muted hover:text-terracotta transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-brand-hairline/50 text-center">
          <p className="text-xs text-brand-ink-subtle">
            AI Model Tier List &mdash; Data updated weekly from Arena AI &amp; OpenRouter
          </p>
        </div>
      </div>
    </footer>
  )
}
