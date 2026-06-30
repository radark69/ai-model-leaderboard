import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for does not exist. Browse AI model rankings or return home.",
  alternates: {
    canonical: "https://bestrankingai.com/404",
  },
}

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <span className="text-7xl font-bold text-zinc-800 mb-4">404</span>
      <h1 className="text-2xl font-bold text-white mb-2">Page Not Found</h1>
      <p className="text-zinc-400 text-sm max-w-md mb-6">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
        Browse our AI model rankings instead.
      </p>
      <h2 className="text-lg font-semibold text-white mb-3">Explore AI Model Rankings</h2>
      <p className="text-zinc-400 text-sm max-w-md mb-8">
        Check our comprehensive AI model tier list to find the best models in coding,
        image generation, reasoning, writing, and general use categories.
      </p>
      <div className="flex gap-4">
        <Link
          href="/"
          className="bg-terracotta hover:bg-terracotta-dark text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
        >
          Home
        </Link>
        <Link
          href="/compare"
          className="bg-zinc-800 hover:bg-zinc-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
        >
          Compare Models
        </Link>
      </div>
    </div>
  )
}
