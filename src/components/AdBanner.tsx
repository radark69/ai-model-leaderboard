import Link from "next/link"

export default function AdBanner() {
  return (
    <footer className="border-t border-zinc-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-6 text-center text-sm text-zinc-600">
        <div id="ad-banner" className="mb-2" />
        <p className="mb-1">AI Model Tier List &mdash; Data updated weekly from Arena AI</p>
        <Link href="/compare" className="text-zinc-500 hover:text-zinc-300 transition-colors">
          Compare models
        </Link>
      </div>
    </footer>
  )
}
