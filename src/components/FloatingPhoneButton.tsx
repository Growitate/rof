import React from 'react';
import { Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export const FloatingPhoneButton: React.FC = () => {
  return (
    <aside aria-label="Quick Call Contact" className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 pb-[env(safe-area-inset-bottom)] pr-[env(safe-area-inset-right)]">
      <a
        href={SITE_CONFIG.contact.telLink}
        className="group relative flex items-center justify-center p-3.5 sm:p-4 rounded-full bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 text-white border-2 sm:border-3 border-black shadow-[4px_4px_0px_#000000] sm:shadow-[5px_5px_0px_#000000] hover:shadow-[7px_7px_0px_#000000] hover:scale-105 active:scale-95 active:shadow-[2px_2px_0px_#000000] transition-all duration-300 cursor-pointer"
        aria-label={`Call ROF Nutrition at ${SITE_CONFIG.contact.phoneDisplay}`}
        title={`Call ${SITE_CONFIG.contact.phoneDisplay}`}
      >
        {/* Pulsing Outer Glow Wave */}
        <span 
          aria-hidden="true" 
          className="absolute inset-0 rounded-full bg-blue-500 opacity-75 animate-ping pointer-events-none -z-10 group-hover:opacity-100"
        />

        {/* Comic Phone Icon */}
        <Phone className="w-5 h-5 sm:w-6 sm:h-6 fill-current text-yellow-300 animate-pulse" />

        {/* Desktop Hover Tooltip / Expanded Label */}
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out font-black text-xs uppercase tracking-wider pl-0 group-hover:pl-2.5 text-white drop-shadow">
          CALL {SITE_CONFIG.contact.phoneFormatted}
        </span>

        {/* Comic Little Tag */}
        <span className="absolute -top-2.5 -left-2 bg-yellow-400 text-black text-[9px] font-black px-1.5 py-0.5 rounded-md border border-black shadow-[1px_1px_0px_#000000] uppercase tracking-tighter transform -rotate-12 hidden sm:block">
          CALL NOW
        </span>
      </a>
    </aside>
  );
};
