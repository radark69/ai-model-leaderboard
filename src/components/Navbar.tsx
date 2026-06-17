"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { CATEGORIES } from "@/lib/types"

export default function Navbar() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 bg-[#09090b]/80 backdrop-blur-lg border-b border-zinc-800/50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <img src="/logo.svg" alt="AI" width="24" height="24" className="shrink-0" />
            <span className="text-lg font-bold text-white tracking-tight">
              AI Tier List
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            <Link
              href="/"
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                pathname === "/"
                  ? "text-white bg-violet-600/20"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-800/50"
              }`}
            >
              Home
            </Link>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/tier/${cat.id}`}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  pathname === `/tier/${cat.id}`
                  ? "text-white bg-violet-600/20"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-800/50"
                }`}
              >
                {cat.label}
              </Link>
            ))}
            <Link
              href="/blog"
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                pathname.startsWith("/blog")
                  ? "text-white bg-violet-600/20"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-800/50"
              }`}
            >
              Blog
            </Link>
            <Link
              href="/compare"
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                pathname === "/compare"
                  ? "text-white bg-violet-600/20"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-800/50"
              }`}
            >
              Compare
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
