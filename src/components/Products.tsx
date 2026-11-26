import React, { useState } from 'react';
import { ShoppingCart, Star, Gift, Check, Sparkles, Info } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { ProductDetailsModal } from './ProductDetailsModal';

interface ProductsProps {
  onOpenOrderModal: (product?: string, size?: string, flavor?: string, price?: string) => void;
  onOpenDetailsModal?: (size?: string, flavor?: string) => void;
}

export const Products: React.FC<ProductsProps> = ({ onOpenOrderModal, onOpenDetailsModal }) => {
  const [selectedFlavor60, setSelectedFlavor60] = useState<string>('TANGY ORANGE');
  const [selectedFlavor30, setSelectedFlavor30] = useState<string>('TANGY ORANGE');
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [detailsModalSize, setDetailsModalSize] = useState('60 SERVINGS');
  const [detailsModalFlavor, setDetailsModalFlavor] = useState('TANGY ORANGE');

  const openDetails = (size: string, flavor: string) => {
    if (onOpenDetailsModal) {
      onOpenDetailsModal(size, flavor);
    } else {
      setDetailsModalSize(size);
      setDetailsModalFlavor(flavor);
      setDetailsModalOpen(true);
    }
  };

  const flavors = [
    { name: 'TANGY ORANGE', img: '/assets/flavor_orange.png', color: 'bg-orange-400 text-black' },
    { name: 'BLUEBERRY', img: '/assets/flavor_blueberry.png', color: 'bg-blue-400 text-black' },
    { name: 'FRUIT PUNCH', img: '/assets/flavor_fruit_punch.png', color: 'bg-red-400 text-black' },
  ];

  const p60 = SITE_CONFIG.products.preLevel7.servings60;
  const p30 = SITE_CONFIG.products.preLevel7.servings30;

  return (
    <section id="products" className="py-10 sm:py-24 bg-[#0a0f1d] relative border-t-4 border-black">
      
      {/* Background Halftone Dots */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        
        {/* Cartoon Section Header */}
        <div className="text-center space-y-2 mb-8 sm:mb-14">
          <div className="inline-block bg-yellow-400 border-2 sm:border-3 border-black px-3.5 py-1 rounded-full font-black text-[10px] sm:text-xs uppercase tracking-widest text-black shadow-[3px_3px_0px_#000000] transform -rotate-2">
            🔥 OFFICIAL PRE-WORKOUT RANGE
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold italic tracking-wide uppercase font-heading text-white comic-stroke">
            CHOOSE YOUR <span className="text-blue-500">POWER!</span>
          </h2>
          
          {/* Global Promotion Badge */}
          <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-red-600 to-pink-600 text-white px-3.5 py-1 rounded-xl border-2 border-black font-black text-xs sm:text-sm tracking-wide uppercase shadow-[3px_3px_0px_#000000] transform rotate-1">
            <Gift className="w-4 h-4 text-yellow-300 animate-bounce" />
            <span>{SITE_CONFIG.promotions.freeShakerAthlete}</span>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
          
          {/* Card 1: 60 SERVINGS (BEST VALUE) */}
          <div 
            onClick={() => openDetails('60 SERVINGS', selectedFlavor60)}
            className="bg-white rounded-3xl p-3.5 sm:p-8 text-black border-3 sm:border-4 border-black shadow-[6px_6px_0px_#000000] sm:shadow-[12px_12px_0px_#000000] relative flex flex-col justify-between transition-all duration-300 cursor-pointer hover:border-blue-600 sm:hover:shadow-[16px_16px_0px_#000000] group"
          >
            
            {/* Corner Servings Badge */}
            <div className="absolute -top-3 left-2 sm:-left-3 bg-yellow-400 border-2 sm:border-3 border-black text-black font-black text-[10px] sm:text-sm px-2.5 sm:px-4 py-1 sm:py-2 rounded-xl sm:rounded-2xl shadow-[2.5px_2.5px_0px_#000000] text-center transform -rotate-2 z-20">
              <span className="block text-sm sm:text-xl font-black leading-none">60</span>
              <span className="text-[7px] sm:text-[10px] tracking-wider uppercase">SERVINGS</span>
            </div>

            {/* Corner Discount Sticker */}
            <div className="absolute -top-3 right-2 sm:-right-3 bg-red-600 text-white border-2 sm:border-3 border-black font-black text-[9px] sm:text-xs px-2.5 sm:px-3 py-1 rounded-xl shadow-[2.5px_2.5px_0px_#000000] transform rotate-3 z-20">
              SAVE ₹{p60.discount.toLocaleString()} (50% OFF)
            </div>

            {/* Content Grid: Compact 2-Col on Mobile / Standard on Desktop */}
            <div className="grid grid-cols-12 sm:grid-cols-2 gap-3 sm:gap-6 items-center pt-3 sm:pt-4">
              
              {/* Product Tub Image Container */}
              <div className="col-span-5 sm:col-span-1 flex flex-col items-center justify-center p-1">
                <img 
                  src={selectedFlavor60 === 'TANGY ORANGE' ? '/assets/product_tub_orange.png' : selectedFlavor60 === 'BLUEBERRY' ? '/assets/product_tub_blueberry.png' : '/assets/product_tub_fruit_punch.png'} 
                  alt={`ROF PRE LEVEL 7 - 60 Servings - ${selectedFlavor60}`} 
                  className="h-32 xs:h-36 sm:h-64 max-w-full object-contain filter drop-shadow-[3px_3px_0px_rgba(0,0,0,0.8)] sm:drop-shadow-[6px_6px_0px_rgba(0,0,0,0.8)] group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Free Shaker Micro-Sticker */}
                <div className="mt-1 bg-yellow-300 text-black border border-black px-1.5 py-0.5 rounded text-[8px] sm:text-[10px] font-black uppercase text-center flex items-center gap-1 shadow-[1px_1px_0px_#000000]">
                  <Gift className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-red-600" />
                  <span>+ Free Shaker</span>
                </div>
              </div>

              {/* Product Info & Bullets */}
              <div className="col-span-7 sm:col-span-1 space-y-2 sm:space-y-3.5 text-left">
                <div>
                  <h3 className="text-xl sm:text-3xl font-black italic tracking-wide text-black uppercase font-heading leading-tight group-hover:text-blue-600 transition-colors">
                    {SITE_CONFIG.products.preLevel7.name}
                  </h3>
                  <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
                    <span className="inline-block bg-blue-500 text-white font-black text-[9px] sm:text-xs px-2 py-0.5 rounded-md uppercase tracking-wider border border-black shadow-[1.5px_1.5px_0px_#000000]">
                      60 SERVINGS PACK
                    </span>
                    <span className="inline-block bg-green-400 text-black font-black text-[8px] sm:text-[10px] px-1.5 py-0.5 rounded-md uppercase border border-black">
                      BEST VALUE
                    </span>
                  </div>
                </div>

                <ul className="space-y-1 text-[10px] sm:text-xs font-black text-gray-900">
                  <li className="flex items-center gap-1.5">
                    <span className="p-0.5 bg-yellow-400 border border-black rounded text-black flex-shrink-0">
                      <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-current" />
                    </span>
                    <span>Explosive Energy & Zero Crash</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="p-0.5 bg-yellow-400 border border-black rounded text-black flex-shrink-0">
                      <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-current" />
                    </span>
                    <span>Laser Focus & Extreme Pump</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="p-0.5 bg-yellow-400 border border-black rounded text-black flex-shrink-0">
                      <Gift className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-red-600" />
                    </span>
                    <span className="text-red-700 font-extrabold">Includes Free Athlete Shaker</span>
                  </li>
                </ul>

                {/* Pricing & Order Button */}
                <div className="pt-1">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-xs sm:text-sm text-gray-500 line-through font-bold">
                      MRP: ₹{p60.mrp.toLocaleString()}
                    </span>
                    <span className="text-xs font-black text-green-700">
                      Save ₹{p60.discount.toLocaleString()}
                    </span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenOrderModal('ROF PRE LEVEL 7', '60 SERVINGS', selectedFlavor60, `₹${p60.price.toLocaleString()}`);
                    }}
                    className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black text-base sm:text-2xl py-2 sm:py-3.5 px-3 sm:px-6 rounded-xl sm:rounded-2xl border-2 sm:border-3 border-black shadow-[3px_3px_0px_#000000] sm:shadow-[5px_5px_0px_#000000] transition-all flex items-center justify-between active:translate-y-0.5 cursor-pointer min-h-[38px] sm:min-h-[48px]"
                  >
                    <div className="flex flex-col text-left leading-none">
                      <span className="text-[9px] sm:text-xs font-extrabold uppercase opacity-90">SPECIAL OFFER</span>
                      <span>₹{p60.price.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded-lg">
                      <span className="text-xs sm:text-sm uppercase">ORDER</span>
                      <ShoppingCart className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* 3 Cartoon Flavors Selection */}
            <div className="mt-3 pt-2.5 sm:mt-6 sm:pt-5 border-t-2 sm:border-t-3 border-black">
              <div className="text-center mb-1.5 sm:mb-3">
                <span className="bg-yellow-400 text-black text-[9px] sm:text-xs font-black px-2.5 py-0.5 rounded-md sm:rounded-xl uppercase tracking-wider font-heading border border-black shadow-[1px_1px_0px_#000000]">
                  SELECT FLAVOR
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1 sm:gap-2">
                {flavors.map((flv) => (
                  <button
                    key={flv.name}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedFlavor60(flv.name);
                    }}
                    className={`flex flex-col items-center p-1 sm:p-2 rounded-xl sm:rounded-2xl border-2 border-black transition-all cursor-pointer ${
                      selectedFlavor60 === flv.name 
                        ? `${flv.color} shadow-[2.5px_2.5px_0px_#000000] scale-102` 
                        : 'bg-gray-100 hover:bg-gray-200 text-black shadow-[1px_1px_0px_#000000]'
                    }`}
                  >
                    <img src={flv.img} alt={flv.name} className="h-5 sm:h-9 w-auto object-contain mb-0.5" />
                    <span className="text-[8px] sm:text-[10px] font-black uppercase text-center tracking-tight leading-none">
                      {flv.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Card 2: 30 SERVINGS (STANDARD PACK) */}
          <div 
            onClick={() => openDetails('30 SERVINGS', selectedFlavor30)}
            className="bg-white rounded-3xl p-3.5 sm:p-8 text-black border-3 sm:border-4 border-black shadow-[6px_6px_0px_#000000] sm:shadow-[12px_12px_0px_#000000] relative flex flex-col justify-between transition-all duration-300 cursor-pointer hover:border-blue-600 sm:hover:shadow-[16px_16px_0px_#000000] group"
          >
            
            {/* Corner Servings Badge */}
            <div className="absolute -top-3 left-2 sm:-left-3 bg-yellow-400 border-2 sm:border-3 border-black text-black font-black text-[10px] sm:text-sm px-2.5 sm:px-4 py-1 sm:py-2 rounded-xl sm:rounded-2xl shadow-[2.5px_2.5px_0px_#000000] text-center transform -rotate-2 z-20">
              <span className="block text-sm sm:text-xl font-black leading-none">30</span>
              <span className="text-[7px] sm:text-[10px] tracking-wider uppercase">SERVINGS</span>
            </div>

            {/* Content Grid: Compact 2-Col on Mobile / Standard on Desktop */}
            <div className="grid grid-cols-12 sm:grid-cols-2 gap-3 sm:gap-6 items-center pt-3 sm:pt-4">
              
              {/* Product Tub Image Container */}
              <div className="col-span-5 sm:col-span-1 flex flex-col items-center justify-center p-1">
                <img 
                  src={selectedFlavor30 === 'TANGY ORANGE' ? '/assets/product_tub_orange.png' : selectedFlavor30 === 'BLUEBERRY' ? '/assets/product_tub_blueberry.png' : '/assets/product_tub_fruit_punch.png'} 
                  alt={`ROF PRE LEVEL 7 - 30 Servings - ${selectedFlavor30}`} 
                  className="h-32 xs:h-36 sm:h-64 max-w-full object-contain filter drop-shadow-[3px_3px_0px_rgba(0,0,0,0.8)] sm:drop-shadow-[6px_6px_0px_rgba(0,0,0,0.8)] group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Free Shaker Micro-Sticker */}
                <div className="mt-1 bg-yellow-300 text-black border border-black px-1.5 py-0.5 rounded text-[8px] sm:text-[10px] font-black uppercase text-center flex items-center gap-1 shadow-[1px_1px_0px_#000000]">
                  <Gift className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-red-600" />
                  <span>+ Free Shaker</span>
                </div>
              </div>

              {/* Product Info & Bullets */}
              <div className="col-span-7 sm:col-span-1 space-y-2 sm:space-y-3.5 text-left">
                <div>
                  <h3 className="text-xl sm:text-3xl font-black italic tracking-wide text-black uppercase font-heading leading-tight group-hover:text-blue-600 transition-colors">
                    {SITE_CONFIG.products.preLevel7.name}
                  </h3>
                  <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
                    <span className="inline-block bg-blue-500 text-white font-black text-[9px] sm:text-xs px-2 py-0.5 rounded-md uppercase tracking-wider border border-black shadow-[1.5px_1.5px_0px_#000000]">
                      30 SERVINGS PACK
                    </span>
                    <span className="inline-block bg-yellow-400 text-black font-black text-[8px] sm:text-[10px] px-1.5 py-0.5 rounded-md uppercase border border-black">
                      STANDARD
                    </span>
                  </div>
                </div>

                <ul className="space-y-1 text-[10px] sm:text-xs font-black text-gray-900">
                  <li className="flex items-center gap-1.5">
                    <span className="p-0.5 bg-yellow-400 border border-black rounded text-black flex-shrink-0">
                      <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-current" />
                    </span>
                    <span>Explosive Energy & Zero Crash</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="p-0.5 bg-yellow-400 border border-black rounded text-black flex-shrink-0">
                      <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-current" />
                    </span>
                    <span>Laser Focus & Extreme Pump</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="p-0.5 bg-yellow-400 border border-black rounded text-black flex-shrink-0">
                      <Gift className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-red-600" />
                    </span>
                    <span className="text-red-700 font-extrabold">Includes Free Athlete Shaker</span>
                  </li>
                </ul>

                {/* Pricing & Order Button */}
                <div className="pt-1">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-xs sm:text-sm text-gray-500 line-through font-bold">
                      MRP: ₹{p30.mrp.toLocaleString()}
                    </span>
                    <span className="text-xs font-black text-green-700">
                      Special Rate
                    </span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenOrderModal('ROF PRE LEVEL 7', '30 SERVINGS', selectedFlavor30, `₹${p30.price.toLocaleString()}`);
                    }}
                    className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black text-base sm:text-2xl py-2 sm:py-3.5 px-3 sm:px-6 rounded-xl sm:rounded-2xl border-2 sm:border-3 border-black shadow-[3px_3px_0px_#000000] sm:shadow-[5px_5px_0px_#000000] transition-all flex items-center justify-between active:translate-y-0.5 cursor-pointer min-h-[38px] sm:min-h-[48px]"
                  >
                    <div className="flex flex-col text-left leading-none">
                      <span className="text-[9px] sm:text-xs font-extrabold uppercase opacity-90">FINAL PRICE</span>
                      <span>₹{p30.price.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded-lg">
                      <span className="text-xs sm:text-sm uppercase">ORDER</span>
                      <ShoppingCart className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* 3 Cartoon Flavors Selection */}
            <div className="mt-3 pt-2.5 sm:mt-6 sm:pt-5 border-t-2 sm:border-t-3 border-black">
              <div className="text-center mb-1.5 sm:mb-3">
                <span className="bg-yellow-400 text-black text-[9px] sm:text-xs font-black px-2.5 py-0.5 rounded-md sm:rounded-xl uppercase tracking-wider font-heading border border-black shadow-[1px_1px_0px_#000000]">
                  SELECT FLAVOR
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1 sm:gap-2">
                {flavors.map((flv) => (
                  <button
                    key={flv.name}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedFlavor30(flv.name);
                    }}
                    className={`flex flex-col items-center p-1 sm:p-2 rounded-xl sm:rounded-2xl border-2 border-black transition-all cursor-pointer ${
                      selectedFlavor30 === flv.name 
                        ? `${flv.color} shadow-[2.5px_2.5px_0px_#000000] scale-102` 
                        : 'bg-gray-100 hover:bg-gray-200 text-black shadow-[1px_1px_0px_#000000]'
                    }`}
                  >
                    <img src={flv.img} alt={flv.name} className="h-5 sm:h-9 w-auto object-contain mb-0.5" />
                    <span className="text-[8px] sm:text-[10px] font-black uppercase text-center tracking-tight leading-none">
                      {flv.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Product Details Modal (Nutritional Facts & Ingredient Composition) */}
      <ProductDetailsModal
        isOpen={detailsModalOpen}
        onClose={() => setDetailsModalOpen(false)}
        onOpenOrderModal={onOpenOrderModal}
        initialFlavor={detailsModalFlavor}
        initialSize={detailsModalSize}
      />
    </section>
  );
};
