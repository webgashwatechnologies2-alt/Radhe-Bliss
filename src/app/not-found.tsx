import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <p className="text-xs font-semibold tracking-[0.2em] uppercase text-saffron">Error 404</p>
      <h1 className="mt-3 font-serif text-4xl font-semibold text-peacock sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-base text-muted">
        The route you are looking for may have moved or is not available. Explore our national
        destinations or return to the home page.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-saffron px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-saffron-hover"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link
          href="/packages"
          className="inline-flex items-center justify-center rounded-full border border-peacock px-5 py-2.5 text-sm font-semibold text-peacock transition-colors hover:bg-peacock-tint"
        >
          Browse Packages
        </Link>
      </div>
    </section>
  );
}
