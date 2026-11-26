import React from 'react';
import { ShoppingCart, Sparkles, Gift } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface FlavorsSectionProps {
  onOpenOrderModal: (product?: string, size?: string, flavor?: string, price?: string) => void;
}

export const FlavorsSection: React.FC<FlavorsSectionProps> = ({ onOpenOrderModal }) => {
  const flavorCards = [
    {
      id: 'orange',
      name: 'TANGY ORANGE',
      tagline: 'Citrus Surge & Zesty Rush!',
      desc: 'A crisp, explosive burst of sun-ripened oranges. Formulated to ignite your tastebuds before hitting heavy sets!',
      img: '/assets/product_tub_orange.png',
      badge: 'BOOM! CITRUS RUSH',
      cardBg: 'bg-[#fff5e6]',
      headerBg: 'bg-[#ff7700]',
      borderColor: 'border-black',
      tilt: 'md:-rotate-1',
      btnColor: 'bg-[#ff6600] hover:bg-[#e65c00] text-white shadow-[#ff6600]/40',
      stickerText: '🍊 100% REAL ZEST',
      notes: ['Sun-Ripened Zest', 'Zero Aftertaste', 'Instant Energy'],
      ingredientBgClass: 'from-orange-500/10 to-transparent',
    },
    {
      id: 'blueberry',
      name: 'BLUEBERRY BLAST',
      tagline: 'Wild Berry Explosion!',
      desc: 'Intense wild blueberry punch packed with rich sweet berry notes and a smooth crisp finish. Pure berry power!',
      img: '/assets/product_tub_blueberry.png',
      badge: 'ZAP! BERRY POWER',
      cardBg: 'bg-[#eef5ff]',
      headerBg: 'bg-[#0066ff]',
      borderColor: 'border-black',
      tilt: 'md:rotate-1',
      btnColor: 'bg-[#0055ff] hover:bg-[#0044cc] text-white shadow-[#0055ff]/40',
      stickerText: '🫐 BERRY PUNCH',
      notes: ['Wild Berry Sweetness', 'Rich Flavor', 'Smooth Hydration'],
      ingredientBgClass: 'from-blue-500/10 to-transparent',
    },
    {
      id: 'fruitpunch',
      name: 'FRUIT PUNCH',
      tagline: 'Tropical Fruit Mania!',
      desc: 'A high-octane blend of strawberries, pineapples, cherries, and apples for ultimate taste sensation!',
      img: '/assets/product_tub_fruit_punch.png',
      badge: 'POW! TROPICAL RUSH',
      cardBg: 'bg-[#ffeef2]',
      headerBg: 'bg-[#ff0044]',
      borderColor: 'border-black',
      tilt: 'md:-rotate-1',
      btnColor: 'bg-[#ff0033] hover:bg-[#cc0029] text-white shadow-[#ff0033]/40',
      stickerText: '🍓 TROPICAL BLAST',
      notes: ['Triple Fruit Hit', 'Bold Tropical Blast', 'Max Crave'],
      ingredientBgClass: 'from-pink-500/10 to-transparent',
    },
  ];

  return (
    <section id="flavors" className="py-12 sm:py-20 bg-white text-gray-900 relative overflow-hidden border-t-4 border-black">
      
      {/* Comic Halftone Dot Pattern Background */}
      <div className="absolute inset-0 bg-[radial-gradient(#000000_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        
        {/* Cartoon Header */}
        <div className="text-center space-y-2.5 mb-10 sm:mb-16">
          <div className="inline-block bg-yellow-400 border-2 sm:border-3 border-black px-3.5 py-1 rounded-full font-black text-[10px] sm:text-xs uppercase tracking-widest text-black shadow-[3px_3px_0px_#000000] transform -rotate-2">
            ⚡ CRAVE THE POWER
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold italic tracking-wide uppercase font-heading text-black comic-stroke">
            3 EXPLOSIVE <span className="text-blue-600">FLAVORS!</span>
          </h2>
          <p className="text-gray-800 text-xs sm:text-lg font-bold max-w-2xl mx-auto">
            Zero chalkiness! No bitter aftertaste! Just 3 mouth-watering, high-impact flavors ready to power your workout.
          </p>

          {/* Promotion Banner */}
          <div className="inline-flex items-center gap-1.5 bg-yellow-300 border-2 border-black px-3 py-1 rounded-xl text-black font-black text-xs uppercase tracking-wide shadow-[2px_2px_0px_#000000]">
            <Gift className="w-3.5 h-3.5 text-red-600" />
            <span>{SITE_CONFIG.promotions.freeShakerShort}</span>
          </div>
        </div>

        {/* 3 Cartoon Cards Grid - Sized with extra spacing so cards don't clip on hover */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-8 items-stretch py-4">
          {flavorCards.map((flv) => (
            <div 
              key={flv.id}
              className={`relative ${flv.cardBg} ${flv.tilt} rounded-3xl p-4.5 sm:p-7 border-3 sm:border-4 border-black shadow-[6px_6px_0px_#000000] sm:shadow-[10px_10px_0px_#000000] flex flex-col justify-between transition-transform duration-300 ease-out md:hover:scale-105 md:hover:shadow-[14px_14px_0px_#000000] md:hover:z-30 z-10 overflow-visible`}
            >
              {/* Background Ingredient Art Container (Structured for Future Ingredient Overlays) */}
              <div 
                aria-hidden="true"
                className={`absolute inset-0 rounded-3xl bg-gradient-to-b ${flv.ingredientBgClass} opacity-60 pointer-events-none overflow-hidden -z-0`}
              />

              {/* Comic Sticker Top Right */}
              <div className="absolute -top-3.5 -right-1.5 bg-yellow-300 border-2 border-black px-2.5 py-0.5 rounded-lg font-black text-[9px] sm:text-[11px] uppercase tracking-wider text-black shadow-[2px_2px_0px_#000000] z-20 transform rotate-6">
                {flv.stickerText}
              </div>

              {/* Top Badge & Header */}
              <div className="space-y-2 relative z-10">
                <div className="inline-block">
                  <span className={`${flv.headerBg} text-white border border-black px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_#000000]`}>
                    {flv.badge}
                  </span>
                </div>

                <div className="space-y-0.5">
                  <h3 className="text-2xl sm:text-4xl font-black italic tracking-wide text-black uppercase font-heading">
                    {flv.name}
                  </h3>
                  <p className="text-[11px] sm:text-sm font-black text-gray-800 italic">
                    "{flv.tagline}"
                  </p>
                </div>
              </div>

              {/* Center Image Box (Responsive, Consistent across all 3 cards, Structured for Asset Swapping) */}
              <div className="my-3 sm:my-5 relative w-full max-w-[260px] sm:max-w-[280px] aspect-square mx-auto rounded-2xl overflow-hidden bg-black border-3 border-black shadow-[4px_4px_0px_#000000] flex items-center justify-center p-1 z-10">
                <img 
                  src={flv.img} 
                  alt={flv.name} 
                  className="w-full h-full object-contain rounded-xl"
                  loading="lazy"
                />
              </div>

              {/* Description & Tasting Notes */}
              <div className="space-y-3 relative z-10">
                <p className="text-xs sm:text-sm text-gray-900 font-extrabold leading-relaxed">
                  {flv.desc}
                </p>

                {/* Comic Notes Pills */}
                <div className="flex flex-wrap gap-1 pt-0.5">
                  {flv.notes.map((note, idx) => (
                    <span 
                      key={idx} 
                      className="px-2 py-0.5 rounded-md bg-white text-[9px] sm:text-[10px] font-black text-black border border-black shadow-[1.5px_1.5px_0px_#000000]"
                    >
                      {note}
                    </span>
                  ))}
                </div>

                {/* Pricing Hint & Action Button */}
                <div className="pt-1 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-black text-gray-800 px-1">
                    <span>60 Servings: <strong className="text-blue-700">₹1,249</strong></span>
                    <span className="text-[10px] bg-yellow-300 px-1.5 py-0.5 rounded border border-black">+ FREE SHAKER</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenOrderModal('ROF PRE LEVEL 7', '60 SERVINGS', flv.name, '₹1,249')}
                    className={`w-full py-3 sm:py-3.5 px-4 rounded-xl sm:rounded-2xl ${flv.btnColor} border-2 sm:border-3 border-black font-black text-xs sm:text-sm uppercase tracking-wider shadow-[3px_3px_0px_#000000] sm:shadow-[5px_5px_0px_#000000] flex items-center justify-center gap-2 transition-all transform active:translate-y-0.5 cursor-pointer min-h-[44px]`}
                  >
                    <span>ORDER {flv.name}</span>
                    <ShoppingCart className="w-4 h-4" />
                  </button>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
