'use client';

import { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import specialOfferRibbon from '@/images/destinations/popupfomspecialoffer.png';

function IndiaFlagIcon() {
  return (
    <svg
      viewBox="0 0 24 16"
      className="h-3.5 w-5 shrink-0 overflow-hidden rounded-[2px] border border-black/10"
      aria-hidden="true"
    >
      <rect width="24" height="5.33" y="0" fill="#FF9933" />
      <rect width="24" height="5.34" y="5.33" fill="#FFFFFF" />
      <rect width="24" height="5.33" y="10.67" fill="#138808" />
      <circle cx="12" cy="8" r="1.9" fill="none" stroke="#000080" strokeWidth="0.6" />
      <circle cx="12" cy="8" r="0.45" fill="#000080" />
    </svg>
  );
}

export function EnquiryPopup() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setOpen(true);
    }, 2000);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-popup-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      onClick={() => setOpen(false)}
    >
      <div
        className="relative flex aspect-square w-[min(92vw,440px)] flex-col items-center justify-center rounded-full border border-white/25 bg-gradient-to-b from-[#0E2B44]/85 via-[#253240]/85 to-[#3D2E30]/85 px-8 py-10 text-center text-white shadow-[0_28px_70px_rgba(0,0,0,0.55)] backdrop-blur-md sm:px-14"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close special offers popup"
          className="absolute right-4 top-4 z-20 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/35 bg-black/40 text-white transition-colors hover:bg-[#E63946]"
        >
          <X className="h-4 w-4" />
        </button>
        <img
          src={specialOfferRibbon.src}
          alt="Special Offers"
          className="pointer-events-none absolute -top-8 left-[48%] w-[170px] -translate-x-1/2 select-none object-contain drop-shadow-lg sm:-top-10 sm:w-[210px]"
        />
        {submitted ? (
          <div className="mt-6 flex flex-col items-center">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300 ring-2 ring-emerald-400/40">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h2
              id="enquiry-popup-title"
              className="mt-4 font-serif text-xl font-bold text-white sm:text-2xl"
            >
              Thank You, {name.trim()}!
            </h2>
            <p className="mt-2 max-w-[260px] text-xs text-white/85 sm:text-sm">
              We&apos;ve received your details and will send your personalized offer shortly.
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-5 rounded-md bg-[#E63946] px-6 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-md transition-colors hover:bg-[#D12836]"
            >
              Close
            </button>
          </div>
        ) : (
          <div className="mt-8 w-full sm:mt-10">
            <h2
              id="enquiry-popup-title"
              className="font-serif text-xl font-semibold tracking-tight text-white sm:text-[23px]"
            >
              Get Personalized Offers
            </h2>
            <p className="mt-0.5 text-xs font-medium text-white/90 sm:text-sm">
              Enter your details and submit
            </p>
            <form onSubmit={handleSubmit} className="mt-4 space-y-3 sm:mt-5 sm:space-y-3.5">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name *"
                aria-label="Name"
                className="h-10 w-full rounded-md bg-white px-3.5 text-sm text-ink placeholder:text-gray-500 shadow-xs focus:outline-2 focus:outline-[#E63946]"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email *"
                aria-label="Email"
                className="h-10 w-full rounded-md bg-white px-3.5 text-sm text-ink placeholder:text-gray-500 shadow-xs focus:outline-2 focus:outline-[#E63946]"
              />
              <div className="flex h-10 w-full overflow-hidden rounded-md bg-white shadow-xs focus-within:outline-2 focus-within:outline-[#E63946]">
                <span className="inline-flex shrink-0 items-center gap-1.5 border-r border-gray-200 bg-gray-50 px-2.5 text-xs font-semibold text-ink">
                  <IndiaFlagIcon />
                  <span>+91</span>
                </span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone *"
                  aria-label="Phone"
                  className="h-full w-full bg-white px-3 text-sm text-ink placeholder:text-gray-500 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="mt-2 inline-flex h-10 min-w-[130px] items-center justify-center rounded-md bg-[#E63946] px-7 text-sm font-bold uppercase tracking-wide text-white shadow-md transition-colors hover:bg-[#D12836]"
              >
                SUBMIT
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
