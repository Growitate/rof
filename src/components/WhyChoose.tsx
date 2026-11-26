import React from 'react';
import { ScratchCard } from './ScratchCard';
import { SITE_CONFIG } from '../config/siteConfig';

interface WhyChooseProps {
  onOpenDetailsModal?: (size?: string, flavor?: string) => void;
  onOpenLabReportModal?: () => void;
  onOpenOrderModal?: (product?: string, size?: string, flavor?: string, price?: string) => void;
}

export const WhyChoose: React.FC<WhyChooseProps> = ({ onOpenDetailsModal, onOpenLabReportModal, onOpenOrderModal }) => {
  const standardPillars = [
    {
      title: "REAL INGREDIENTS",
      subtitle: "No hidden blends.",
      img: "/assets/why_real_ingredients.png",
      badge: "100% CLEAN",
    },
    {
      title: "PROPER KNOWLEDGE",
      subtitle: "Backed by science.",
      img: "/assets/why_proper_knowledge.png",
      badge: "LAB TESTED",
    },
    {
      title: "FREE SHAKER",
      subtitle: "With every pre-workout!",
      img: "/assets/why_shaker.png",
      badge: "ATHLETE GRADE",
      highlight: true,
    },
  ];

  return (
    <section id="why-rof" className="py-12 sm:py-24 bg-[#080d1a] relative overflow-hidden border-t-4 border-black">
      
      {/* Halftone dot texture */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        
        {/* Cartoon Header */}
        <div className="text-center space-y-2 mb-10 sm:mb-16">
          <div className="inline-block bg-yellow-400 border-2 sm:border-3 border-black px-3.5 py-1 rounded-full font-black text-[10px] sm:text-xs uppercase tracking-widest text-black shadow-[3px_3px_0px_#000000] transform -rotate-2">
            🛡️ THE ROF ADVENTURE & ADVANTAGE
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold italic tracking-wide uppercase font-heading text-white comic-stroke">
            WHY CHOOSE <span className="text-blue-500">ROF NUTRITION?</span>
          </h2>
          <p className="text-gray-300 text-xs sm:text-base font-bold max-w-xl mx-auto">
            {SITE_CONFIG.promotions.freeShakerAthlete}
          </p>
        </div>

        {/* 4 Pillars Grid with Interactive Scratch Card replacing High Pump */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          
          {/* Pillar 1: Real Ingredients — Clickable for Nutrition & Ingredients Modal */}
          <div 
            onClick={() => onOpenDetailsModal && onOpenDetailsModal('60 SERVINGS', 'TANGY ORANGE')}
            className="bg-white rounded-3xl p-4 sm:p-5 border-3 sm:border-4 border-black shadow-[6px_6px_0px_#000000] sm:shadow-[8px_8px_0px_#000000] flex flex-col items-center text-center justify-between group transition-all duration-300 relative cursor-pointer hover:-translate-y-1.5 hover:shadow-[10px_10px_0px_#000000] hover:border-blue-600 active:scale-[0.98] select-none"
            title="Click to view full Nutritional Facts & Ingredients"
          >
            <div className="absolute -top-3 bg-yellow-400 border-2 border-black px-2.5 py-0.5 rounded-lg font-black text-[9px] sm:text-[10px] uppercase text-black shadow-[2px_2px_0px_#000000] z-20">
              {standardPillars[0].badge}
            </div>

            <div className="w-36 h-36 sm:w-full sm:h-44 rounded-2xl overflow-hidden my-2 sm:my-2.5 relative flex items-center justify-center bg-gray-900 border-2 sm:border-3 border-black shadow-inner p-1 mx-auto flex-shrink-0">
              <img 
                src={standardPillars[0].img} 
                alt={standardPillars[0].title} 
                className="w-full h-full object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="space-y-1 w-full pt-1">
              <h3 className="text-lg sm:text-2xl font-black italic tracking-wide text-black uppercase font-heading leading-tight group-hover:text-blue-600 transition-colors">
                {standardPillars[0].title}
              </h3>
              <p className="text-[11px] sm:text-sm font-extrabold text-gray-800 tracking-wide">
                {standardPillars[0].subtitle}
              </p>
              
              {/* Interaction Hint + Action Button */}
              <div className="pt-2 w-full flex flex-col items-center gap-1">
                <div className="flex items-center justify-center gap-1 text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-blue-600 group-hover:text-black transition-colors">
                  <span className="text-xs sm:text-sm animate-bounce">👆</span>
                  <span>TAP TO SEE</span>
                </div>
                <span className="inline-block bg-blue-600 text-white group-hover:bg-yellow-400 group-hover:text-black font-black text-[11px] sm:text-xs px-3 py-1.5 rounded-xl border-2 border-black shadow-[2.5px_2.5px_0px_#000000] transition-all w-full">
                  🔍 View Nutrition Facts
                </span>
              </div>
            </div>
          </div>

          {/* Pillar 2: Proper Knowledge — Clickable for Official Certified Lab Test Report */}
          <div 
            onClick={() => onOpenLabReportModal ? onOpenLabReportModal() : (onOpenDetailsModal && onOpenDetailsModal('60 SERVINGS', 'TANGY ORANGE'))}
            className="bg-white rounded-3xl p-4 sm:p-5 border-3 sm:border-4 border-black shadow-[6px_6px_0px_#000000] sm:shadow-[8px_8px_0px_#000000] flex flex-col items-center text-center justify-between group transition-all duration-300 relative cursor-pointer hover:-translate-y-1.5 hover:shadow-[10px_10px_0px_#000000] hover:border-blue-600 active:scale-[0.98] select-none"
            title="Click to view Official Certified Lab Test Report"
          >
            <div className="absolute -top-3 bg-yellow-400 border-2 border-black px-2.5 py-0.5 rounded-lg font-black text-[9px] sm:text-[10px] uppercase text-black shadow-[2px_2px_0px_#000000] z-20">
              {standardPillars[1].badge}
            </div>

            <div className="w-36 h-36 sm:w-full sm:h-44 rounded-2xl overflow-hidden my-2 sm:my-2.5 relative flex items-center justify-center bg-gray-900 border-2 sm:border-3 border-black shadow-inner p-1 mx-auto flex-shrink-0">
              <img 
                src={standardPillars[1].img} 
                alt={standardPillars[1].title} 
                className="w-full h-full object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="space-y-1 w-full pt-1">
              <h3 className="text-lg sm:text-2xl font-black italic tracking-wide text-black uppercase font-heading leading-tight group-hover:text-blue-600 transition-colors">
                {standardPillars[1].title}
              </h3>
              <p className="text-[11px] sm:text-sm font-extrabold text-gray-800 tracking-wide">
                {standardPillars[1].subtitle}
              </p>
              
              {/* Interaction Hint + Action Button */}
              <div className="pt-2 w-full flex flex-col items-center gap-1">
                <div className="flex items-center justify-center gap-1 text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-blue-600 group-hover:text-black transition-colors">
                  <span className="text-xs sm:text-sm animate-bounce">👆</span>
                  <span>TAP TO SEE</span>
                </div>
                <span className="inline-block bg-blue-600 text-white group-hover:bg-yellow-400 group-hover:text-black font-black text-[11px] sm:text-xs px-3 py-1.5 rounded-xl border-2 border-black shadow-[2.5px_2.5px_0px_#000000] transition-all w-full">
                  📜 View Lab Certificate
                </span>
              </div>
            </div>
          </div>

          {/* Pillar 3: INTERACTIVE SCRATCH & WIN (Replaces High Pump) */}
          <div className="bg-yellow-300 rounded-3xl p-4 sm:p-5 border-3 sm:border-4 border-black shadow-[6px_6px_0px_#000000] sm:shadow-[8px_8px_0px_#000000] flex flex-col items-center text-center justify-between transition-all duration-300 relative">
            <div className="absolute -top-3 bg-red-500 text-white border-2 border-black px-2.5 py-0.5 rounded-lg font-black text-[9px] sm:text-[10px] uppercase shadow-[2px_2px_0px_#000000] z-20 animate-pulse">
              🎁 SCRATCH & WIN
            </div>

            <div className="w-full my-2 sm:my-2.5">
              <ScratchCard />
            </div>

            <div className="space-y-0.5 w-full pt-1">
              <h3 className="text-lg sm:text-2xl font-black italic tracking-wide text-black uppercase font-heading leading-tight">
                SCRATCH & WIN
              </h3>
              <p className="text-[11px] sm:text-sm font-extrabold text-gray-900 tracking-wide">
                Reveal your athlete surprise!
              </p>
            </div>
          </div>

          {/* Pillar 4: Free Shaker / Athlete Grade — Clickable to order */}
          <div 
            onClick={() => onOpenOrderModal && onOpenOrderModal('ROF PRE LEVEL 7', '60 SERVINGS', 'TANGY ORANGE', '₹1,249')}
            className="bg-white rounded-3xl p-4 sm:p-5 border-3 sm:border-4 border-black shadow-[6px_6px_0px_#000000] sm:shadow-[8px_8px_0px_#000000] flex flex-col items-center text-center justify-between group transition-all duration-300 relative cursor-pointer hover:-translate-y-1.5 hover:shadow-[10px_10px_0px_#000000] hover:border-blue-600 active:scale-[0.98] select-none"
            title="Click to claim free shaker with order"
          >
            <div className="absolute -top-3 bg-yellow-400 border-2 border-black px-2.5 py-0.5 rounded-lg font-black text-[9px] sm:text-[10px] uppercase text-black shadow-[2px_2px_0px_#000000] z-20">
              {standardPillars[2].badge}
            </div>

            <div className="w-36 h-36 sm:w-full sm:h-44 rounded-2xl overflow-hidden my-2 sm:my-2.5 relative flex items-center justify-center bg-gray-900 border-2 sm:border-3 border-black shadow-inner p-1 mx-auto flex-shrink-0">
              <img 
                src={standardPillars[2].img} 
                alt={standardPillars[2].title} 
                className="w-full h-full object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="space-y-1 w-full pt-1">
              <h3 className="text-lg sm:text-2xl font-black italic tracking-wide text-black uppercase font-heading leading-tight group-hover:text-blue-600 transition-colors">
                {standardPillars[2].title}
              </h3>
              <p className="text-[11px] sm:text-sm font-extrabold text-blue-700 tracking-wide">
                {standardPillars[2].subtitle}
              </p>
              
              {/* Interaction Hint + Action Button */}
              <div className="pt-2 w-full flex flex-col items-center gap-1">
                <div className="flex items-center justify-center gap-1 text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-green-700 group-hover:text-black transition-colors">
                  <span className="text-xs sm:text-sm animate-bounce">👆</span>
                  <span>TAP TO CLAIM</span>
                </div>
                <span className="inline-block bg-yellow-300 text-black group-hover:bg-green-500 font-black text-[11px] sm:text-xs px-3 py-1.5 rounded-xl border-2 border-black shadow-[2.5px_2.5px_0px_#000000] transition-all w-full">
                  🎁 Claim Free Shaker
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
