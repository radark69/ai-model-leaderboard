import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "AI Model Tier List privacy policy. Learn how we collect, use, and protect your data. No personal data is stored or tracked by our service.",
  keywords: [
    "privacy policy", "AI site privacy", "data protection", "cookie policy",
  ],
  openGraph: {
    title: "Privacy Policy \u2014 AI Model Tier List",
    description: "How AI Model Tier List handles your data and privacy.",
  },
}

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-white mb-6">Privacy Policy</h1>
      <p className="text-sm text-zinc-500 mb-8">Last updated: June 17, 2026</p>

      <div className="space-y-6 text-zinc-300 text-sm leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-white mb-2">Information We Collect</h2>
          <p className="text-zinc-400">
            AI Model Tier List is a static website that does not collect, store, or process
            any personal data from its visitors. We do not use cookies, tracking scripts, or
            analytics services that capture personally identifiable information.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white mb-2">Third-Party Links</h2>
          <p className="text-zinc-400">
            Our website contains links to third-party websites, including OpenRouter and
            individual model provider pages. We are not responsible for the privacy practices
            of these external sites. We encourage you to review their privacy policies before
            providing any personal information.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white mb-2">Data Sources</h2>
          <p className="text-zinc-400">
            All model rankings and ELO scores displayed on this website are sourced from
            publicly available data from Arena AI (formerly LMSYS Chatbot Arena) and
            OpenRouter APIs. No user-specific data is used in generating these rankings.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white mb-2">Affiliate Disclosure</h2>
          <p className="text-zinc-400">
            Some links on this website, including model usage links, may contain affiliate
            identifiers. We may earn a small commission at no additional cost to you if
            you make a purchase through these links.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white mb-2">Contact</h2>
          <p className="text-zinc-400">
            If you have any questions about this privacy policy, please reach out through
            our <a href="/contact" className="text-violet-400 hover:text-violet-300 transition-colors">contact page</a>.
          </p>
        </section>
      </div>
    </div>
  )
}
