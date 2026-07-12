import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Contact AI Support",
  description:
    "Get in touch with the AI Model Tier List team. Send feedback, report issues, or ask questions about AI model rankings.",
  keywords: [
    "contact AI tier list", "report issue", "feedback", "AI rankings support",
  ],
  alternates: {
    canonical: "https://bestrankingai.com/contact",
  },
}

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-brand-ink mb-6">Contact Us</h1>

      <div className="space-y-6 text-brand-ink-muted text-sm leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-brand-ink mb-2">Get in Touch</h2>
          <p className="text-brand-ink-muted">
            Have feedback, suggestions, or found an issue with the rankings? We&apos;d
            love to hear from you. Reach out through any of the channels below.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-brand-ink mb-2">Report an Issue</h2>
          <p className="text-brand-ink-muted">
            Found a bug or missing model? We review all submissions during our weekly data update.
            Email us at <a href="mailto:contact@bestrankingai.com" className="text-terracotta hover:text-terracotta-light transition-colors">contact@bestrankingai.com</a>
            <br />
            or reach out on social media for the fastest response.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-brand-ink mb-2">Useful Pages</h2>
          <ul className="space-y-1">
            <li>
              <Link href="/about" className="text-terracotta hover:text-terracotta-light transition-colors">
                About AI Model Tier List &rarr;
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="text-terracotta hover:text-terracotta-light transition-colors">
                Privacy Policy &rarr;
              </Link>
            </li>
            <li>
              <Link href="/terms" className="text-terracotta hover:text-terracotta-light transition-colors">
                Terms &amp; Conditions &rarr;
              </Link>
            </li>
          </ul>
        </section>

        <section className="bg-brand-surface/50 border border-brand-hairline rounded-lg p-6">
          <h2 className="text-lg font-semibold text-brand-ink mb-2">Missing a Model?</h2>
          <p className="text-brand-ink-muted">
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
