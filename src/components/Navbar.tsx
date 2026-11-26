import React, { useState, useEffect } from 'react';
import { Phone, Instagram, Menu, X, ShoppingCart, ChevronRight, Gift, Sparkles } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';
import { SITE_CONFIG } from '../config/siteConfig';

interface NavbarProps {
  onOpenOrderModal: (product?: string, size?: string, flavor?: string, price?: string) => void;
  mobileMenuOpen?: boolean;
  setMobileMenuOpen?: (open: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  onOpenOrderModal, 
  mobileMenuOpen: controlledMenuOpen, 
  setMobileMenuOpen: controlledSetMenuOpen 
}) => {
  const [internalMenuOpen, setInternalMenuOpen] = useState(false);
  
  const mobileMenuOpen = controlledMenuOpen !== undefined ? controlledMenuOpen : internalMenuOpen;
  const setMobileMenuOpen = controlledSetMenuOpen !== undefined ? controlledSetMenuOpen : setInternalMenuOpen;

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  return (
    <header className="absolute top-0 left-0 right-0 z-40 bg-transparent py-2 sm:py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 sm:h-24 gap-4">
          
          {/* Brand Logo */}
          <a href="#home" className="group flex items-center flex-shrink-0">
            <BrandLogo />
          </a>

          {/* Desktop Navigation Links — Crisp Comic Pill with Generous Spacing */}
          <nav className="hidden md:flex items-center gap-7 bg-white/95 backdrop-blur-md px-7 py-2.5 rounded-full border-2 border-black shadow-[3px_3px_0px_#000000] flex-shrink-0">
            <a href="#home" className="text-xs font-black tracking-wider text-black hover:text-blue-600 transition-colors uppercase cursor-pointer">
              HOME
            </a>
            <a href="#products" className="text-xs font-black tracking-wider text-gray-800 hover:text-blue-600 transition-colors uppercase cursor-pointer">
              PRODUCTS
            </a>
            <a href="#why-rof" className="text-xs font-black tracking-wider text-gray-800 hover:text-blue-600 transition-colors uppercase cursor-pointer">
              WHY ROF?
            </a>
            <a href="#flavors" className="text-xs font-black tracking-wider text-gray-800 hover:text-blue-600 transition-colors uppercase cursor-pointer">
              FLAVORS
            </a>
            <a href="#contact" className="text-xs font-black tracking-wider text-gray-800 hover:text-blue-600 transition-colors uppercase cursor-pointer">
              CONTACT
            </a>
          </nav>

          {/* Header Action Buttons (Desktop) — Spacious & Balanced */}
          <div className="hidden xl:flex items-center gap-3 flex-shrink-0">
            <div className="flex items-center gap-1.5 bg-white p-1 rounded-2xl border-2 border-black shadow-[2px_2px_0px_#000000]">
              <a 
                href={SITE_CONFIG.social.instagramRof.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] hover:opacity-90 text-white font-black text-xs tracking-wider uppercase active:scale-95 transition-all cursor-pointer"
                title="ROF Nutrition Instagram"
              >
                <Instagram className="w-3.5 h-3.5 text-white" />
                <span>@rofnutrition</span>
              </a>

              <a 
                href={SITE_CONFIG.social.instagramFitboxx.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] hover:opacity-90 text-white font-black text-xs tracking-wider uppercase active:scale-95 transition-all cursor-pointer"
                title="Fitboxx Nutrition Instagram"
              >
                <Instagram className="w-3.5 h-3.5 text-white" />
                <span>@fitboxx</span>
              </a>
            </div>

            <a 
              href={SITE_CONFIG.contact.telLink}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black text-xs sm:text-sm tracking-wider uppercase border-2 border-black shadow-[2px_2px_0px_#000000] active:scale-95 transition-all cursor-pointer"
            >
              <Phone className="w-4 h-4 text-white fill-current" />
              <span>{SITE_CONFIG.contact.phoneFormatted}</span>
            </a>
          </div>

          {/* Mobile Buttons */}
          <div className="flex md:hidden items-center gap-2">
            <button 
              onClick={() => onOpenOrderModal('ROF PRE LEVEL 7', '60 SERVINGS', 'TANGY ORANGE', '₹1,249')}
              className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-black flex items-center gap-1.5 border-2 border-black shadow-[2px_2px_0px_#000000] active:scale-95 cursor-pointer"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>ORDER</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 rounded-xl text-black bg-white hover:bg-yellow-300 border-2 border-black shadow-[2px_2px_0px_#000000] focus:outline-none active:scale-95 cursor-pointer"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>

        </div>
      </div>

      {/* ========================================================
          FULL-SCREEN MOBILE NAVIGATION MENU (Light Theme, Clean & Isolated)
          ======================================================== */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-[#f8faff] text-black flex flex-col justify-between p-5 xs:p-6 overflow-y-auto animate-fadeIn">
          
          {/* Subtle Halftone Pattern on Light Canvas */}
          <div className="absolute inset-0 bg-[radial-gradient(#000000_1.2px,transparent_1.2px)] [background-size:18px_18px] opacity-[0.05] pointer-events-none" />

          {/* Top Bar inside Fullscreen Menu */}
          <div className="relative z-10 flex items-center justify-between pb-4 border-b-2 border-gray-200 flex-shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-black border-2 border-black shadow-[2px_2px_0px_#000000] overflow-hidden flex items-center justify-center p-0.5 flex-shrink-0">
                <img 
                  src={SITE_CONFIG.brand.logo} 
                  alt={SITE_CONFIG.brand.name} 
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
              <div className="flex flex-col select-none text-left">
                <span className="font-extrabold text-xl tracking-tight text-black uppercase italic font-heading leading-tight">
                  ROF <span className="text-blue-600">NUTRITION</span>
                </span>
                <span className="text-[9px] tracking-widest text-blue-700 font-extrabold uppercase -mt-0.5">
                  REAL OVER FAKE
                </span>
              </div>
            </div>

            {/* Close Button */}
            <button 
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-black border-2 border-black shadow-[2.5px_2.5px_0px_#000000] active:scale-95 cursor-pointer flex-shrink-0"
              aria-label="Close navigation menu"
            >
              <X className="w-6 h-6 stroke-[3]" />
            </button>
          </div>

          {/* Navigation Links — Light Theme High-Contrast Comic Cards */}
          <nav className="relative z-10 flex flex-col gap-3 py-6 my-auto flex-grow justify-center">
            
            <a 
              href="#home" 
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between p-4 rounded-2xl bg-white border-2 border-black hover:bg-yellow-50 text-black font-heading text-2xl font-black tracking-wider uppercase transition-all shadow-[3px_3px_0px_#000000] active:translate-y-0.5"
            >
              <span className="flex items-center gap-3">
                <span className="text-xl">🏠</span>
                <span>HOME</span>
              </span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </a>

            <a 
              href="#products" 
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between p-4 rounded-2xl bg-white border-2 border-black hover:bg-yellow-50 text-black font-heading text-2xl font-black tracking-wider uppercase transition-all shadow-[3px_3px_0px_#000000] active:translate-y-0.5"
            >
              <span className="flex items-center gap-3">
                <span className="text-xl">⚡</span>
                <span>PRODUCTS</span>
              </span>
              <span className="bg-yellow-400 text-black text-[9px] font-black px-2.5 py-0.5 rounded-md border border-black uppercase font-sans tracking-wide">
                50% OFF
              </span>
            </a>

            <a 
              href="#why-rof" 
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between p-4 rounded-2xl bg-white border-2 border-black hover:bg-yellow-50 text-black font-heading text-2xl font-black tracking-wider uppercase transition-all shadow-[3px_3px_0px_#000000] active:translate-y-0.5"
            >
              <span className="flex items-center gap-3">
                <span className="text-xl">🛡️</span>
                <span>WHY ROF?</span>
              </span>
              <span className="bg-blue-600 text-white text-[9px] font-black px-2.5 py-0.5 rounded-md border border-black uppercase font-sans tracking-wide">
                LAB TESTED
              </span>
            </a>

            <a 
              href="#flavors" 
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between p-4 rounded-2xl bg-white border-2 border-black hover:bg-yellow-50 text-black font-heading text-2xl font-black tracking-wider uppercase transition-all shadow-[3px_3px_0px_#000000] active:translate-y-0.5"
            >
              <span className="flex items-center gap-3">
                <span className="text-xl">🍓</span>
                <span>3 FLAVORS</span>
              </span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </a>

            <a 
              href="#contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between p-4 rounded-2xl bg-white border-2 border-black hover:bg-yellow-50 text-black font-heading text-2xl font-black tracking-wider uppercase transition-all shadow-[3px_3px_0px_#000000] active:translate-y-0.5"
            >
              <span className="flex items-center gap-3">
                <span className="text-xl">📞</span>
                <span>CONTACT US</span>
              </span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </a>

          </nav>

          {/* Bottom Action Area — Clean & Isolated */}
          <div className="relative z-10 space-y-3 pt-3 border-t-2 border-gray-200 flex-shrink-0 pb-[max(1rem,env(safe-area-inset-bottom))]">
            
            {/* Free Shaker Promotion Banner */}
            <div className="bg-gradient-to-r from-red-600 via-pink-600 to-red-600 text-white py-2 px-3 rounded-xl border-2 border-black font-black text-xs uppercase tracking-wider text-center flex items-center justify-center gap-1.5 shadow-[2px_2px_0px_#000000]">
              <Gift className="w-4 h-4 text-yellow-300 animate-bounce" />
              <span>{SITE_CONFIG.promotions.freeShakerShort} • Athlete Grade</span>
            </div>

            {/* Single Clean WhatsApp Order Button (Nothing Behind It) */}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenOrderModal('ROF PRE LEVEL 7', '60 SERVINGS', 'TANGY ORANGE', '₹1,249');
              }}
              className="w-full py-4 px-4 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 active:from-green-400 text-black font-black text-base uppercase tracking-wider border-3 border-black shadow-[4px_4px_0px_#000000] flex items-center justify-center gap-2 cursor-pointer transition-all active:translate-y-0.5"
            >
              <WhatsAppIcon className="w-5 h-5 text-black" />
              <span>ORDER ON WHATSAPP • ₹1,249</span>
            </button>

          </div>

        </div>
      )}
    </header>
  );
};
