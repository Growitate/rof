import React from 'react';
import { ShoppingCart, ChevronRight, Gift } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface HeroProps {
  onOpenOrderModal: (product?: string, size?: string, flavor?: string, price?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenOrderModal }) => {
  return (
    <section id="home" className="relative w-full overflow-hidden bg-[#060b18]">
      
      {/* ========================================================
          MOBILE HERO LAYOUT (1. Text on Top -> 2. Wolf & Tub Banner -> 3. CTAs Below)
          ======================================================== */}
      <div className="block md:hidden w-full bg-gradient-to-b from-[#e8f1ff] via-[#dbeafe] to-[#edf4ff] relative overflow-hidden">
        
        {/* Dynamic comic halftone dot texture */}
        <div className="absolute inset-0 bg-[radial-gradient(#1d4ed8_1.2px,transparent_1.2px)] [background-size:18px_18px] opacity-[0.08] pointer-events-none" />

        {/* 1. TOP: Title, Badges & Subtitle */}
        <div className="px-4 pt-20 pb-3 flex flex-col items-center justify-start text-center space-y-3 relative z-10">
          
          {/* Main Comic Title - Stacked Funky Comic Block */}
          <div className="flex flex-col items-center space-y-0 select-none font-funky py-1">
            <span className="text-6xl xs:text-7xl font-black text-black tracking-wider transform -rotate-2 inline-block drop-shadow-[3px_3px_0px_#2563eb] leading-none">
              REAL
            </span>
            <span className="inline-block bg-yellow-400 text-black text-2xl xs:text-3xl font-black px-4 py-0.5 rounded-xl border-2 sm:border-3 border-black shadow-[3px_3px_0px_#000000] transform rotate-2 -my-1 z-10 tracking-widest">
              OVER
            </span>
            <span className="text-6xl xs:text-7xl font-black text-blue-600 tracking-wider transform -rotate-1 inline-block drop-shadow-[3px_3px_0px_#000000] leading-none">
              FAKE
            </span>
          </div>

          {/* Badges: PRE-WORKOUT + PROMO FREE SHAKER */}
          <div className="flex flex-col items-center gap-2 pt-0.5">
            <div className="bg-yellow-400 text-black border-2 border-black font-black px-4 py-1 text-xs uppercase italic tracking-wider shadow-[3px_3px_0px_#000000] rounded-xl transform -rotate-1">
              {SITE_CONFIG.brand.subTagline}
            </div>

            <div className="bg-gradient-to-r from-red-600 to-pink-600 text-white border-2 border-black font-black px-3.5 py-0.5 text-[10px] xs:text-[11px] uppercase tracking-wider shadow-[2.5px_2.5px_0px_#000000] rounded-lg transform rotate-1 flex items-center gap-1">
              <Gift className="w-3.5 h-3.5 text-yellow-300" />
              <span>{SITE_CONFIG.promotions.freeShakerShort} • Athlete Grade</span>
            </div>
          </div>

          {/* Subtitle */}
          <div className="text-gray-800 font-extrabold text-xs xs:text-sm tracking-wide leading-snug">
            <p>Engineered for athletes.</p>
            <p>Built for results.</p>
          </div>

        </div>

        {/* 2. MIDDLE: Clean Unobstructed Wolf & Tub Artwork Banner */}
        <div className="w-full px-3 py-2 relative z-10">
          <div className="w-full rounded-2xl overflow-hidden shadow-[4px_4px_0px_rgba(0,0,0,0.15)] bg-white">
            <img 
              src="/assets/hero_bg.png" 
              alt="ROF Nutrition Wolf & Tub Hero Banner" 
              className="w-full h-auto object-contain block"
            />
          </div>
        </div>

        {/* 3. BOTTOM: Action CTA Buttons */}
        <div className="px-4 pt-2 pb-8 flex flex-col items-center justify-start text-center relative z-10">
          <div className="flex flex-col gap-2.5 w-full max-w-[270px]">
            {/* SHOP NOW Button */}
            <button
              onClick={() => onOpenOrderModal('ROF PRE LEVEL 7', '60 SERVINGS', 'TANGY ORANGE', '₹1,249')}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black text-sm tracking-wider uppercase border-2 border-black shadow-[4px_4px_0px_#000000] active:translate-y-0.5 transition-all cursor-pointer min-h-[44px]"
            >
              <span>SHOP NOW • ₹1,249</span>
              <ShoppingCart className="w-4 h-4" />
            </button>

            {/* KNOW MORE Button */}
            <a
              href="#products"
              className="w-full inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-black font-black text-sm tracking-wider uppercase border-2 border-black shadow-[4px_4px_0px_#000000] active:translate-y-0.5 transition-all cursor-pointer min-h-[44px]"
            >
              <span>KNOW MORE</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>

      {/* ========================================================
          DESKTOP HERO LAYOUT (Natural 16:9 Aspect Ratio & Optimized Left-Aligned Grid)
          ======================================================== */}
      <div className="hidden md:flex relative w-full aspect-[16/9] min-h-[540px] lg:min-h-[640px] xl:min-h-[720px] max-h-[92vh] items-center pt-24 lg:pt-28 pb-6 lg:pb-8">
        {/* Desktop Banner Image Container */}
        <div className="absolute inset-0 z-0 w-full h-full">
          <img 
            src="/assets/hero_bg.png" 
            alt="ROF Nutrition Desktop Hero Background" 
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Desktop Content Overlay — Perfectly fits the left white canvas zone without encroaching on wolf mascot */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 xl:px-16 w-full h-full flex items-center">
          <div className="w-[42%] max-w-md lg:max-w-lg xl:max-w-xl space-y-3 sm:space-y-4 lg:space-y-5 text-left">
            
            {/* Title - Funky Comic Pop Layout */}
            <div className="flex flex-col items-start space-y-0 select-none font-funky">
              <span className="text-7xl lg:text-8xl xl:text-9xl font-black text-black tracking-wider transform -rotate-2 inline-block drop-shadow-[4px_4px_0px_#2563eb] leading-none">
                REAL
              </span>
              <span className="inline-block bg-yellow-400 text-black text-3xl lg:text-4xl xl:text-5xl font-black px-5 py-1 rounded-2xl border-3 border-black shadow-[4px_4px_0px_#000000] transform rotate-2 -my-2 z-10 tracking-widest">
                OVER
              </span>
              <span className="text-7xl lg:text-8xl xl:text-9xl font-black text-blue-600 tracking-wider transform -rotate-1 inline-block drop-shadow-[4px_4px_0px_#000000] leading-none">
                FAKE
              </span>
            </div>

            {/* Badges */}
            <div className="flex flex-col items-start gap-2">
              <div className="bg-yellow-400 text-black border-2 border-black font-black px-3.5 py-1 text-xs lg:text-sm uppercase italic tracking-wider shadow-[3px_3px_0px_#000000] rounded-xl transform -rotate-1 inline-block">
                {SITE_CONFIG.brand.subTagline}
              </div>

              <div className="bg-gradient-to-r from-red-600 to-pink-600 text-white border-2 border-black font-black px-3 py-0.5 text-[10px] lg:text-xs uppercase tracking-wider shadow-[2.5px_2.5px_0px_#000000] rounded-lg transform rotate-1 inline-flex items-center gap-1.5">
                <Gift className="w-3.5 h-3.5 text-yellow-300" />
                <span>{SITE_CONFIG.promotions.freeShakerShort} • Athlete Grade</span>
              </div>
            </div>

            {/* Subtitle */}
            <div className="text-gray-900 font-extrabold text-xs sm:text-sm lg:text-base tracking-wide leading-tight space-y-0.5">
              <p>Engineered for athletes.</p>
              <p>Built for results.</p>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-3 pt-1">
              <button
                onClick={() => onOpenOrderModal('ROF PRE LEVEL 7', '60 SERVINGS', 'TANGY ORANGE', '₹1,249')}
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 lg:px-7 py-2.5 sm:py-3 rounded-xl lg:rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-black text-xs sm:text-sm lg:text-base tracking-wider uppercase border-2 lg:border-3 border-black shadow-[4px_4px_0px_#000000] hover:shadow-[6px_6px_0px_#000000] active:translate-y-0.5 transition-all cursor-pointer min-h-[44px] sm:min-h-[48px]"
              >
                <span>SHOP NOW • ₹1,249</span>
                <ShoppingCart className="w-4 h-4" />
              </button>

              <a
                href="#products"
                className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 lg:px-6 py-2.5 sm:py-3 rounded-xl lg:rounded-2xl bg-white hover:bg-gray-100 text-black font-black text-xs sm:text-sm lg:text-base tracking-wider uppercase border-2 lg:border-3 border-black shadow-[4px_4px_0px_#000000] hover:shadow-[6px_6px_0px_#000000] active:translate-y-0.5 transition-all cursor-pointer min-h-[44px] sm:min-h-[48px]"
              >
                <span>KNOW MORE</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>

          </div>
        </div>
      </div>

    </section>
  );
};
