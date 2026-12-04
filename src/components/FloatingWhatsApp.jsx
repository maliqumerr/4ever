import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../config/brand';

export default function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(
    'Hello 4Ever Miles Tour and Travel! I am exploring your Kashmir packages and would like assistance.'
  );

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2.5">
      <a
        href={BRAND.phoneHref}
        aria-label="Call 4Ever Miles on 6005596396"
        className="group flex items-center gap-2.5 bg-white hover:bg-[#F6F2EA] text-[#1B4332] pl-3 pr-4 py-2.5 rounded-full shadow-xl border border-[#D8CBB8] transition-all duration-300 hover:scale-105"
      >
        <span className="w-8 h-8 rounded-full bg-[#1B4332] text-[#C59B43] flex items-center justify-center shrink-0">
          <Phone className="w-4 h-4" />
        </span>
        <span className="hidden sm:inline text-sm font-bold pr-1">
          Call {BRAND.phoneDisplay}
        </span>
      </a>

      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with 4Ever Miles on WhatsApp"
        className="group flex items-center gap-2.5 bg-[#1B4332] hover:bg-[#122D21] text-white pl-3.5 pr-4 py-3 rounded-full shadow-xl border border-[#C59B43]/40 transition-all duration-300 hover:scale-105"
      >
        <span className="w-9 h-9 rounded-full bg-[#25D366] text-[#0B2214] flex items-center justify-center shrink-0">
          <MessageCircle className="w-5 h-5" />
        </span>
        <span className="hidden sm:inline text-sm font-semibold pr-1">
          WhatsApp Kashmir Desk
        </span>
      </a>
    </div>
  );
}
