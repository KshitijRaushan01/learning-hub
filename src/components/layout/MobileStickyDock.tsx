// src/components/layout/MobileStickyDock.tsx
'use client';

import Link from 'next/link';
import { Phone, MessageCircle } from 'lucide-react';

export default function MobileStickyDock({
  phoneNumber = '+91 98765 43210',
  whatsappNumber = '+91 98765 43210',
}: {
  phoneNumber?: string;
  whatsappNumber?: string;
}) {
  const telHref = `tel:${phoneNumber.replace(/\s+/g, '')}`;
  const waDigits = whatsappNumber.replace(/\D/g, '');
  const whatsapp = `https://wa.me/${waDigits}?text=Hi%2C%20I%27d%20like%20to%20book%20a%20free%20demo%20class.`;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-card border-t border-hairline px-4 py-3 flex gap-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)]">
      <a
        href={telHref}
        className="flex-1 inline-flex items-center justify-center gap-2 min-h-12 rounded-full bg-text-primary text-white text-base font-semibold hover:bg-text-primary/90 transition-colors"
      >
        <Phone className="w-5 h-5" aria-hidden="true" />
        Call Now
      </a>
      <a
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 inline-flex items-center justify-center gap-2 min-h-12 rounded-full bg-brand-navy text-white text-base font-semibold hover:bg-brand-navy/90 transition-colors"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
        WhatsApp Chat
      </a>
    </div>
  );
}
