'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { RotateCcw } from 'lucide-react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Unhandled page error:', error.digest ?? 'unknown');
  }, [error]);

  return (
    <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <p className="text-xs font-semibold tracking-[0.2em] uppercase text-saffron">
        Something went wrong
      </p>
      <h1 className="mt-3 font-serif text-4xl font-semibold text-peacock sm:text-5xl">
        We hit an unexpected pause
      </h1>
      <p className="mt-4 max-w-md text-base text-muted">
        Please try refreshing this page. If the issue persists, head back to our home page or reach
        out to our team.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex items-center gap-2 rounded-full bg-saffron px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-saffron-hover"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Try Again
        </button>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-full border border-peacock px-5 py-2.5 text-sm font-semibold text-peacock transition-colors hover:bg-peacock-tint"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
