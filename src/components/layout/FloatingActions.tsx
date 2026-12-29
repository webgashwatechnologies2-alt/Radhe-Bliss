import { MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '@/data/site-config';

export function FloatingActions() {
  return (
    <div
      className="fixed bottom-5 right-4 z-30 flex flex-col gap-2.5 sm:right-6"
      aria-label="Quick contact actions"
    >
      <a
        href={siteConfig.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#1F6B43] text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#185636]"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
      </a>
      <a
        href={siteConfig.phoneHref}
        aria-label="Call Radhe Bliss Travels"
        className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-saffron text-white shadow-lg transition-transform hover:scale-105 hover:bg-saffron-hover"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
      </a>
    </div>
  );
}
