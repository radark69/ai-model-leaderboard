"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { CATEGORIES } from "@/lib/types"
import { Sparkles, GitCompare, ArrowRight } from "lucide-react"

export default function Navbar() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 glass border-b border-brand-hairline/50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <Link href="/" className="flex items-center gap-2 shrink-0 group">
            <div className="bg-gradient-to-br from-terracotta to-amber p-1.5 rounded-lg">
              <Sparkles size={16} className="text-brand-ink" />
            </div>
            <span className="text-lg font-bold text-brand-ink tracking-tight">
              AI Tier List
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            <Link
              href="/"
              className={`px-3 py-1.5 rounded-button text-sm font-medium transition-all duration-200 ${
                pathname === "/"
                  ? "text-terracotta bg-terracotta/10"
                  : "text-brand-ink-muted hover:text-brand-ink hover:bg-brand-surface-elevated/50"
              }`}
            >
              Home
            </Link>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/tier/${cat.id}`}
                className={`px-3 py-1.5 rounded-button text-sm font-medium transition-all duration-200 ${
                  pathname === `/tier/${cat.id}`
                  ? "text-terracotta bg-terracotta/10"
                  : "text-brand-ink-muted hover:text-brand-ink hover:bg-brand-surface-elevated/50"
                }`}
              >
                {cat.label}
              </Link>
            ))}
            <Link
              href="/blog"
              className={`px-3 py-1.5 rounded-button text-sm font-medium transition-all duration-200 ${
                pathname.startsWith("/blog")
                  ? "text-terracotta bg-terracotta/10"
                  : "text-brand-ink-muted hover:text-brand-ink hover:bg-brand-surface-elevated/50"
              }`}
            >
              Blog
            </Link>
            <Link
              href="/compare"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-button text-sm font-medium transition-all duration-200 ${
                pathname === "/compare"
                  ? "text-terracotta bg-terracotta/10"
                  : "text-brand-ink-muted hover:text-brand-ink hover:bg-brand-surface-elevated/50"
              }`}
            >
              <GitCompare size={14} />
              Compare
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
