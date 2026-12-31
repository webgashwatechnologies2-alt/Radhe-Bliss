import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/data/site-config';

export const metadata: Metadata = {
  title: `Terms & Conditions | ${siteConfig.name}`,
  description: `Review the booking terms, cancellation rules, and travel guidelines of ${siteConfig.name}.`,
};

export default function TermsAndConditionsPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E11D2E]">
          Legal Information
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Terms &amp; Conditions
        </h1>
        <p className="mt-2 text-sm text-muted">Last updated: December 31, 2026</p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink/90 sm:text-[15px]">
          <section>
            <h2 className="text-lg font-bold text-ink">1. Bookings &amp; Payments</h2>
            <p className="mt-2 text-muted">
              All tour packages and hotel reservations with {siteConfig.name} are subject to
              availability. A booking is considered confirmed only after receipt of the agreed
              advance deposit and written confirmation from our travel desk.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-ink">2. Pricing &amp; Inclusions</h2>
            <p className="mt-2 text-muted">
              Package prices are quoted based on current hotel tariffs, fuel rates, and taxes.
              Any items not explicitly listed under &ldquo;Inclusions&rdquo;—such as personal
              expenses, entry tickets, adventure activities, or additional meals—are payable
              directly by the traveller.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-ink">3. Cancellations &amp; Refunds</h2>
            <p className="mt-2 text-muted">
              Cancellation charges depend on the number of days prior to departure and the
              policies of respective hotels, airlines, and transport partners. Refunds, where
              applicable, are processed within 7–14 working days after deducting non-refundable
              partner charges.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-ink">4. Travel Documents &amp; Permits</h2>
            <p className="mt-2 text-muted">
              Travellers are responsible for carrying valid government-issued photo ID proof
              (and any required medical or age certificates) for hotel check-in, inner line
              permits, and sightseeing zones such as Ladakh, Spiti, or Char Dham routes.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-ink">5. Itinerary Changes</h2>
            <p className="mt-2 text-muted">
              In the event of weather disruptions, landslides, road closures, or government
              advisories, {siteConfig.name} reserves the right to modify or reroute itineraries
              in the best interest of guest safety.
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
