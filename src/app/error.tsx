"use client"

import Link from "next/link"

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <span className="text-7xl font-bold text-zinc-800 mb-4">500</span>
      <h1 className="text-2xl font-bold text-white mb-2">Something Went Wrong</h1>
      <p className="text-zinc-400 text-sm max-w-md mb-8">
        An unexpected error occurred. Please try again or return home.
      </p>
      <div className="flex gap-4">
        <button
          onClick={reset}
          className="bg-violet-600 hover:bg-violet-500 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="bg-zinc-800 hover:bg-zinc-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
        >
          Home
        </Link>
      </div>
    </div>
  )
}
