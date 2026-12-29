'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { siteConfig } from '@/data/site-config';
import hero1 from '@/images/hero/hero1.webp';

export function ContactClient() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-canvas pb-16">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#082E36] py-14 text-white sm:py-16">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${hero1.src}')` }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#071C24]/92 via-[#071C24]/75 to-[#071C24]/50"
        />

        <div className="relative z-10 mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-white/80"
          >
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-white">Contact Us</span>
          </nav>

          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#F6D7A3]">
            Get in Touch
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Plan Your Next Journey With Us
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            Have questions about a package, custom itinerary, hotel booking, or group tour?
            Reach out to our travel specialists directly.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-[1480px] px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Contact Cards */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-peacock-tint text-peacock">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-base font-bold text-ink">Call Us Directly</h2>
                  <p className="mt-1 text-xs text-muted">
                    Speak with our holiday &amp; yatra experts
                  </p>
                  <div className="mt-3 flex flex-col gap-1.5">
                    <a
                      href={siteConfig.phoneHref}
                      className="text-base font-extrabold tabular-nums text-peacock hover:underline"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                    <a
                      href={siteConfig.secondaryPhoneHref}
                      className="text-base font-extrabold tabular-nums text-peacock hover:underline"
                    >
                      {siteConfig.secondaryPhoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#15803D]">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-base font-bold text-ink">WhatsApp Instant Support</h2>
                  <p className="mt-1 text-xs text-muted">
                    Quick quotes, itinerary PDFs &amp; hotel availability
                  </p>
                  <a
                    href={siteConfig.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#15803D] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#166534]"
                  >
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm space-y-4">
              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-saffron" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold text-ink">Email</p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-sm text-muted hover:text-peacock"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-saffron" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold text-ink">Office</p>
                  <p className="text-sm text-muted">{siteConfig.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-saffron" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold text-ink">Working Hours</p>
                  <p className="text-sm text-muted">{siteConfig.hours}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Enquiry Form */}
          <div
            id="enquiry"
            className="rounded-2xl border border-border bg-surface p-6 shadow-md sm:p-8 lg:col-span-7"
          >
            <h2 className="text-xl font-bold text-ink sm:text-2xl">
              Send Us a Trip Enquiry
            </h2>
            <p className="mt-1.5 text-sm text-muted">
              Fill in your travel preferences and our team will get back to you with a
              tailored quote.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-xl border border-[#86EFAC] bg-[#F0FDF4] p-6 text-center">
                <CheckCircle2
                  className="mx-auto h-9 w-9 text-[#15803D]"
                  aria-hidden="true"
                />
                <h3 className="mt-3 text-lg font-bold text-[#15803D]">
                  Thank You for Reaching Out!
                </h3>
                <p className="mt-1 text-sm text-muted">
                  Our travel specialist will call you shortly on your provided number.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-semibold text-ink"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Enter your name"
                      className="h-11 w-full rounded-xl border border-border bg-canvas/40 px-3.5 text-sm text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-peacock"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-1.5 block text-xs font-semibold text-ink"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      placeholder="+91 98XXX XXXXX"
                      className="h-11 w-full rounded-xl border border-border bg-canvas/40 px-3.5 text-sm text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-peacock"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-semibold text-ink"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="h-11 w-full rounded-xl border border-border bg-canvas/40 px-3.5 text-sm text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-peacock"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-destination"
                      className="mb-1.5 block text-xs font-semibold text-ink"
                    >
                      Preferred Destination
                    </label>
                    <select
                      id="contact-destination"
                      className="h-11 w-full rounded-xl border border-border bg-canvas/40 px-3.5 text-sm text-ink focus-visible:outline-2 focus-visible:outline-peacock"
                    >
                      <option value="">Select destination</option>
                      <option value="Himachal">Himachal Pradesh</option>
                      <option value="Kashmir">Kashmir</option>
                      <option value="Spiti">Spiti Valley</option>
                      <option value="Leh Ladakh">Leh Ladakh</option>
                      <option value="Uttarakhand">Uttarakhand / Char Dham</option>
                      <option value="Rajasthan">Rajasthan</option>
                      <option value="Kerala">Kerala</option>
                      <option value="Goa">Goa</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-semibold text-ink"
                  >
                    Message / Trip Requirements
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Share travel dates, number of adults/children, or any special requests..."
                    className="w-full rounded-xl border border-border bg-canvas/40 p-3.5 text-sm text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-peacock"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-saffron px-7 text-sm font-bold text-white shadow-sm transition-colors hover:bg-saffron-hover"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Submit Enquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
