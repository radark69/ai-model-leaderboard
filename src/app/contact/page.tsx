import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the AI Model Tier List team. Send feedback, report issues, or ask questions about AI model rankings.",
  keywords: [
    "contact AI tier list", "report issue", "feedback", "AI rankings support",
  ],
  openGraph: {
    title: "Contact Us \u2014 AI Model Tier List",
    description: "Contact the AI Model Tier List team for feedback, issues, or inquiries.",
  },
}

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-white mb-6">Contact Us</h1>

      <div className="space-y-6 text-zinc-300 text-sm leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-white mb-2">Get in Touch</h2>
          <p className="text-zinc-400">
            Have feedback, suggestions, or found an issue with the rankings? We&apos;d
            love to hear from you. Reach out through any of the channels below.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white mb-2">GitHub Issues</h2>
          <p className="text-zinc-400">
            <a
              href="https://github.com/radark69/ai-model-leaderboard/issues"
              className="text-violet-400 hover:text-violet-300 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open an issue on GitHub &rarr;
            </a>
            <br />
            Report bugs, request features, or submit data corrections.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white mb-2">Useful Pages</h2>
          <ul className="space-y-1">
            <li>
              <Link href="/about" className="text-violet-400 hover:text-violet-300 transition-colors">
                About AI Model Tier List &rarr;
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="text-violet-400 hover:text-violet-300 transition-colors">
                Privacy Policy &rarr;
              </Link>
            </li>
            <li>
              <Link href="/terms" className="text-violet-400 hover:text-violet-300 transition-colors">
                Terms &amp; Conditions &rarr;
              </Link>
            </li>
          </ul>
        </section>

        <section className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-2">Missing a Model?</h2>
          <p className="text-zinc-400">
            If you know of an AI model that should be in our rankings but isn&apos;t,
            please open a GitHub issue with the model&apos;s name and provider. We update
            our data weekly from Arena AI and OpenRouter, so new models are added
            automatically as they appear.
          </p>
        </section>
      </div>
    </div>
  )
}
