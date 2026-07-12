import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "AI Model Tier List privacy policy. Learn how we collect, use, and protect your data. No personal data is stored or tracked by our service.",
  keywords: [
    "privacy policy", "AI site privacy", "data protection", "cookie policy",
  ],
  alternates: {
    canonical: "https://bestrankingai.com/privacy",
  },
}

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-brand-ink mb-6">Privacy Policy</h1>
      <p className="text-sm text-brand-ink-subtle mb-8">Last updated: June 17, 2026</p>

      <div className="space-y-6 text-brand-ink-muted text-sm leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-brand-ink mb-2">Information We Collect</h2>
          <p className="text-brand-ink-muted">
            AI Model Tier List is a static website that does not collect, store, or process
            any personal data from its visitors. We do not use cookies, tracking scripts, or
            analytics services that capture personally identifiable information.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-brand-ink mb-2">Google AdSense &amp; Cookies</h2>
          <p className="text-brand-ink-muted">
            This website uses Google AdSense, a service that displays advertisements using cookies
            and web beacons. Google AdSense uses the DoubleClick cookie to serve relevant ads based
            on your browsing history and interests. When you visit our site, Google may collect
            information about your visit including your IP address, browser type, device type, and
            pages you have viewed.
          </p>
          <p className="text-brand-ink-muted mt-2">
            You can opt out of personalized advertising by visiting Google&apos;s
            <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer" className="text-terracotta hover:text-terracotta-light transition-colors ml-1">
              Ads Settings
            </a>. You can also opt out of third-party vendor cookies used for personalized advertising
            by visiting <a href="https://optout.networkadvertising.org/" target="_blank" rel="noopener noreferrer" className="text-terracotta hover:text-terracotta-light transition-colors">
              NAI&apos;s opt-out page
            </a>.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-brand-ink mb-2">Cookie Consent</h2>
          <p className="text-brand-ink-muted">
            When you first visit our site, a cookie consent banner allows you to accept or decline
            non-essential cookies. Essential cookies required for the basic functioning of the site
            are always active. Your cookie preferences are stored locally and can be updated at any
            time. Declining cookies will not prevent you from using our website but may affect the
            relevance of advertisements displayed.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-brand-ink mb-2">Third-Party Links</h2>
          <p className="text-brand-ink-muted">
            Our website contains links to third-party websites, including OpenRouter and
            individual model provider pages. We are not responsible for the privacy practices
            of these external sites. We encourage you to review their privacy policies before
            providing any personal information.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-brand-ink mb-2">Data Sources</h2>
          <p className="text-brand-ink-muted">
            All model rankings and ELO scores displayed on this website are sourced from
            publicly available data from Arena AI (formerly LMSYS Chatbot Arena) and
            OpenRouter APIs. No user-specific data is used in generating these rankings.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-brand-ink mb-2">Affiliate Disclosure</h2>
          <p className="text-brand-ink-muted">
            Some links on this website, including model usage links, may contain affiliate
            identifiers. We may earn a small commission at no additional cost to you if
            you make a purchase through these links.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-brand-ink mb-2">Contact</h2>
          <p className="text-brand-ink-muted">
            If you have any questions about this privacy policy, please reach out through
            our <a href="/contact" className="text-terracotta hover:text-terracotta-light transition-colors">contact page</a>.
          </p>
        </section>
      </div>
    </div>
  )
}
