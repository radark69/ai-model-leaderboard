import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and conditions for AI Model Tier List. By using this website, you agree to these terms governing the use of our service.",
  keywords: [
    "terms of service", "terms and conditions", "AI site terms", "acceptable use",
  ],
  alternates: {
    canonical: "https://bestrankingai.com/terms",
  },
}

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-brand-ink mb-6">Terms &amp; Conditions</h1>
      <p className="text-sm text-brand-ink-subtle mb-8">Last updated: June 17, 2026</p>

      <div className="space-y-6 text-brand-ink-muted text-sm leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-brand-ink mb-2">Acceptance of Terms</h2>
          <p className="text-brand-ink-muted">
            By accessing and using AI Model Tier List, you agree to be bound by these
            Terms &amp; Conditions. If you do not agree with any part of these terms,
            please do not use our website.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-brand-ink mb-2">Use of Content</h2>
          <p className="text-brand-ink-muted">
            All rankings, tier classifications, and model data presented on this website
            are for informational purposes only. While we strive for accuracy, we make no
            guarantees about the completeness or reliability of the data. Rankings are
            based on community votes and may not reflect individual preferences or specific
            use cases.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-brand-ink mb-2">Intellectual Property</h2>
          <p className="text-brand-ink-muted">
            The content, layout, and design of this website are proprietary. Model names,
            logos, and trademarks belong to their respective owners. This site is not
            affiliated with or endorsed by any of the model providers listed.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-brand-ink mb-2">External Links</h2>
          <p className="text-brand-ink-muted">
            Our website contains links to third-party services including OpenRouter and
            individual AI model providers. We are not responsible for the content, accuracy,
            or practices of these external websites. Use of external links is at your own risk.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-brand-ink mb-2">Limitation of Liability</h2>
          <p className="text-brand-ink-muted">
            AI Model Tier List and its operators shall not be liable for any damages
            arising from the use or inability to use this website, including but not
            limited to reliance on model rankings for critical decisions.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-brand-ink mb-2">Changes to Terms</h2>
          <p className="text-brand-ink-muted">
            We reserve the right to modify these terms at any time. Changes will be
            effective immediately upon posting. Your continued use of the site after
            changes constitutes acceptance of the new terms.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-brand-ink mb-2">Contact</h2>
          <p className="text-brand-ink-muted">
            For questions about these terms, visit our <a href="/contact" className="text-terracotta hover:text-terracotta-light transition-colors">contact page</a>.
          </p>
        </section>
      </div>
    </div>
  )
}
