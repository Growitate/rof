import React from 'react';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FloatingOrderButtonProps {
  onOpenOrderModal: (product?: string, size?: string, flavor?: string, price?: string) => void;
}

export const FloatingOrderButton: React.FC<FloatingOrderButtonProps> = ({ onOpenOrderModal }) => {
  return (
    <aside 
      aria-label="Mobile floating quick order"
      className="fixed bottom-3 inset-x-0 z-40 sm:hidden flex justify-center pointer-events-none pb-[env(safe-area-inset-bottom)] px-4 animate-fadeIn"
    >
      <button
        type="button"
        onClick={() => onOpenOrderModal('ROF PRE LEVEL 7', '60 SERVINGS', 'TANGY ORANGE', '₹1,249')}
        className="pointer-events-auto inline-flex items-center justify-center px-6 py-2.5 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 active:from-green-400 active:to-emerald-500 text-black font-black text-sm uppercase tracking-wider font-heading border-2 border-black shadow-[3px_3px_0px_#000000] active:translate-y-0.5 transition-all cursor-pointer"
        aria-label="Order ROF PRE LEVEL 7 Now"
      >
        <span>ORDER NOW</span>
      </button>
    </aside>
  );
};
