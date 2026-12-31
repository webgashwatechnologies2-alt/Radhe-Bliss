import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/data/site-config';

export const metadata: Metadata = {
  title: `Privacy Policy | ${siteConfig.name}`,
  description: `Read the Privacy Policy of ${siteConfig.name} to learn how we collect, use, and protect your personal information.`,
};

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E11D2E]">
          Legal Information
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-muted">Last updated: December 31, 2026</p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink/90 sm:text-[15px]">
          <section>
            <h2 className="text-lg font-bold text-ink">1. Information We Collect</h2>
            <p className="mt-2 text-muted">
              When you enquire about or book a holiday package with {siteConfig.name}, we may
              collect personal details such as your full name, phone number, email address,
              preferred travel dates, number of travellers, and destination preferences.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-ink">2. How We Use Your Information</h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-muted">
              <li>To prepare customised itineraries, quotes, and travel confirmations.</li>
              <li>To coordinate hotel bookings, private transfers, permits, and tour guides.</li>
              <li>To provide customer support before, during, and after your trip.</li>
              <li>To share relevant offers or updates if you have subscribed to our newsletter.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-ink">3. Data Protection &amp; Sharing</h2>
            <p className="mt-2 text-muted">
              We do not sell or rent your personal information to third parties. Your details are
              shared only with verified service partners (such as hotels, transport operators,
              or permit authorities) strictly to fulfill your confirmed travel arrangements.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-ink">4. Cookies &amp; Analytics</h2>
            <p className="mt-2 text-muted">
              Our website may use basic cookies to improve browsing performance, remember user
              preferences, and understand overall site traffic. You can disable cookies through
              your browser settings at any time.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-ink">5. Contact Us</h2>
            <p className="mt-2 text-muted">
              If you have any questions about this Privacy Policy or wish to update or delete
              your information, please contact us at{' '}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-semibold text-[#0F4C5C] underline hover:text-[#E11D2E]"
              >
                {siteConfig.email}
              </a>{' '}
              or call{' '}
              <a
                href={siteConfig.phoneHref}
                className="font-semibold text-[#0F4C5C] underline hover:text-[#E11D2E]"
              >
                {siteConfig.phoneDisplay}
              </a>
              .
            </p>
          </section>
        </div>

        <div className="mt-10 border-t border-border pt-6">
          <Link
            href="/"
            className="text-sm font-semibold text-[#0F4C5C] transition-colors hover:text-[#E11D2E]"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
