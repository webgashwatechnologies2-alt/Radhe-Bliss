import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/data/site-config';

export const metadata: Metadata = {
  title: `Disclaimer | ${siteConfig.name}`,
  description: `Read the official disclaimer regarding website information, pricing, and third-party services for ${siteConfig.name}.`,
};

export default function DisclaimerPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E11D2E]">
          Legal Information
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Disclaimer
        </h1>
        <p className="mt-2 text-sm text-muted">Last updated: December 31, 2026</p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink/90 sm:text-[15px]">
          <section>
            <h2 className="text-lg font-bold text-ink">1. General Information</h2>
            <p className="mt-2 text-muted">
              The information published on this website by {siteConfig.name} is provided for
              general travel planning purposes. While we strive to keep itineraries, package
              highlights, and pricing accurate and up to date, all details are subject to change
              without prior notice.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-ink">2. Images &amp; Visuals</h2>
            <p className="mt-2 text-muted">
              Photographs shown across destination and package pages are for illustrative
              purposes. Actual views, weather conditions, and hotel room interiors may vary
              depending on season and availability.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-ink">3. Third-Party Services</h2>
            <p className="mt-2 text-muted">
              {siteConfig.name} acts as a travel facilitator connecting guests with independent
              hotels, transport providers, and activity operators. We are not liable for delays,
              service interruptions, natural calamities, or losses arising from circumstances
              beyond our reasonable control.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-ink">4. Verified Communication</h2>
            <p className="mt-2 text-muted">
              Always verify payment instructions directly with our official desk at{' '}
              <a
                href={siteConfig.phoneHref}
                className="font-semibold text-[#0F4C5C] underline hover:text-[#E11D2E]"
              >
                {siteConfig.phoneDisplay}
              </a>{' '}
              or{' '}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-semibold text-[#0F4C5C] underline hover:text-[#E11D2E]"
              >
                {siteConfig.email}
              </a>
              . {siteConfig.name} is not responsible for transactions made through unauthorised
              websites or unverified links.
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
