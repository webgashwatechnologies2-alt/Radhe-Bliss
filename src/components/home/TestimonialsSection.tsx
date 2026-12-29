import Link from 'next/link';
import { ArrowRight, Quote, Star } from 'lucide-react';

const REVIEWS = [
  {
    name: 'Rohit & Neha Sharma',
    trip: 'Kashmir Classic (5N/6D)',
    quote:
      'Everything from Srinagar airport pickup to our Gulmarg stay and houseboat evening was seamless. Our driver was punctual and very courteous.',
  },
  {
    name: 'Anil Verma & Family',
    trip: 'Haridwar Rishikesh Spiritual Retreat (11N/12D)',
    quote:
      'Travelling with senior parents felt completely stress-free. Hotels were clean, meals were on time, and the team checked in with us daily.',
  },
  {
    name: 'Priya & Kunal Mehta',
    trip: 'Munnar & Vagamon Rolling Tea Hills Scenic Retreat (5N/6D)',
    quote:
      'Munnar tea gardens and the Alleppey private houseboat were unforgettable. Transparent pricing with zero last-minute surprises.',
  },
];

export function TestimonialsSection() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-surface py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron">
              Guest Stories
            </p>
            <h2
              id="testimonials-heading"
              className="mt-1.5 text-2xl font-bold tracking-tight text-ink sm:text-[1.75rem]"
            >
              Loved by Families &amp; Travellers
            </h2>
          </div>

          <Link
            href="/bookings"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-peacock hover:underline"
          >
            <span>Plan Your Trip</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-7 grid gap-6 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <article
              key={review.name}
              className="flex flex-col justify-between rounded-2xl border border-border bg-canvas p-6 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5">
                    {[0, 1, 2, 3, 4].map((starIdx) => (
                      <Star
                        key={starIdx}
                        className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-peacock/30" aria-hidden="true" />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-ink/90">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-5 border-t border-border pt-3.5">
                <p className="text-sm font-bold text-ink">{review.name}</p>
                <p className="text-xs font-medium text-muted">{review.trip}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
