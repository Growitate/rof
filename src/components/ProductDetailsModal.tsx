import React, { useEffect } from 'react';
import { X, Zap, ShieldCheck, Flame, ShoppingCart, Sparkles, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface ProductDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenOrderModal: (product?: string, size?: string, flavor?: string, price?: string) => void;
  initialFlavor?: string;
  initialSize?: string;
}

export const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({
  isOpen,
  onClose,
  onOpenOrderModal,
  initialFlavor = 'TANGY ORANGE',
  initialSize = '60 SERVINGS',
}) => {
  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const nutritionalData = [
    { nutrient: 'Energy', scoop1: '18 kcal', scoop2: '36 kcal' },
    { nutrient: 'Protein', scoop1: '0g', scoop2: '0g' },
    { nutrient: 'Carbohydrate', scoop1: '1.1g', scoop2: '2.2g' },
    { nutrient: 'Total Sugar', scoop1: '0g', scoop2: '0g' },
    { nutrient: 'Added Sugar', scoop1: '0g', scoop2: '0g' },
    { nutrient: 'Total Fat', scoop1: '0g', scoop2: '0g' },
    { nutrient: 'Sodium', scoop1: '44.72mg', scoop2: '89.44mg' },
  ];

  const ingredientData = [
    { name: 'L-Citrulline DL-Malate', scoop1: '2200 mg', scoop2: '4400 mg', role: 'Nitric Oxide & Massive Pumps' },
    { name: 'Beta-Alanine', scoop1: '1000 mg', scoop2: '2000 mg', role: 'Muscular Endurance & Tingles' },
    { name: 'Caffeine Anhydrous', scoop1: '100 mg', scoop2: '200 mg', role: 'Explosive Energy & Mental Drive' },
    { name: 'L-Theanine', scoop1: '15 mg', scoop2: '30 mg', role: 'Smooth Focus & Zero Crash' },
    { name: 'Black Pepper Extract', scoop1: '1.5 mg', scoop2: '3 mg', role: 'Enhanced Bioavailability & Absorption' },
    { name: 'Taurine', scoop1: '150 mg', scoop2: '300 mg', role: 'Cellular Hydration & Stamina' },
    { name: 'Green Tea Extract', scoop1: '15 mg', scoop2: '30 mg', role: 'Antioxidant & Metabolic Support' },
    { name: 'Betaine Anhydrous', scoop1: '250 mg', scoop2: '500 mg', role: 'Power Output & Muscle Fullness' },
    { name: 'L-Tyrosine', scoop1: '550 mg', scoop2: '1100 mg', role: 'Laser Cognitive Focus' },
    { name: 'L-Arginine', scoop1: '600 mg', scoop2: '1200 mg', role: 'Vascularity & Blood Flow' },
  ];

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      {/* Modal Container — Stop Propagation so clicking inside does not close */}
      <div 
        onClick={(e) => e.stopPropagation()}
        className="bg-white border-3 sm:border-4 border-black rounded-3xl w-full max-w-3xl overflow-hidden shadow-[8px_8px_0px_#000000] sm:shadow-[14px_14px_0px_#000000] text-black relative my-auto max-h-[92dvh] flex flex-col transition-all"
      >
        {/* Cartoon Header */}
        <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 p-4 sm:p-5 border-b-3 sm:border-b-4 border-black flex items-center justify-between relative overflow-hidden flex-shrink-0 text-white">
          {/* Halftone texture */}
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1.5px,transparent_1.5px)] [background-size:16px_16px] opacity-15 pointer-events-none" />

          <div className="relative z-10 flex items-center gap-3">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-black border-2 border-black shadow-[2px_2px_0px_#000000] overflow-hidden flex items-center justify-center p-0.5 flex-shrink-0">
              <img 
                src="/assets/rof_logo.jpg" 
                alt="ROF Logo" 
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            
            <div>
              <div className="inline-flex items-center gap-1 bg-yellow-400 text-black text-[9px] sm:text-[10px] font-black uppercase px-2 py-0.5 rounded-md tracking-wider shadow-[1px_1px_0px_#000000] mb-0.5">
                <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-red-600" />
                <span>OFFICIAL PRODUCT SPECS</span>
              </div>
              <h2 id="product-modal-title" className="font-black text-xl sm:text-2xl lg:text-3xl italic font-heading tracking-wide uppercase leading-none drop-shadow">
                ROF PRE LEVEL 7
              </h2>
              <p className="text-[10px] sm:text-xs font-bold text-blue-100 mt-0.5">
                Nutritional Information & Active Ingredients
              </p>
            </div>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            type="button"
            aria-label="Close product details modal"
            className="p-1.5 sm:p-2 rounded-xl bg-black text-white hover:bg-yellow-400 hover:text-black border-2 border-black shadow-[2px_2px_0px_#000000] transition-colors relative z-10 active:scale-95 cursor-pointer flex-shrink-0"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-3.5 sm:p-6 space-y-5 sm:space-y-6 bg-[#fffdf5] overflow-y-auto flex-grow">
          
          {/* Quick Highlight Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div className="p-2 sm:p-2.5 rounded-xl bg-yellow-100 border-2 border-black shadow-[2px_2px_0px_#000000] text-center">
              <span className="block text-[9px] font-black uppercase text-gray-700">1 SERVING</span>
              <span className="block text-sm sm:text-base font-black text-black font-heading">1 SCOOP (5g)</span>
            </div>
            <div className="p-2 sm:p-2.5 rounded-xl bg-blue-100 border-2 border-black shadow-[2px_2px_0px_#000000] text-center">
              <span className="block text-[9px] font-black uppercase text-gray-700">DOUBLE SHOT</span>
              <span className="block text-sm sm:text-base font-black text-black font-heading">2 SCOOPS (10g)</span>
            </div>
            <div className="p-2 sm:p-2.5 rounded-xl bg-green-100 border-2 border-black shadow-[2px_2px_0px_#000000] text-center">
              <span className="block text-[9px] font-black uppercase text-gray-700">SUGAR</span>
              <span className="block text-sm sm:text-base font-black text-black font-heading">0g ADDED</span>
            </div>
            <div className="p-2 sm:p-2.5 rounded-xl bg-purple-100 border-2 border-black shadow-[2px_2px_0px_#000000] text-center">
              <span className="block text-[9px] font-black uppercase text-gray-700">BONUS</span>
              <span className="block text-sm sm:text-base font-black text-red-600 font-heading">FREE SHAKER</span>
            </div>
          </div>

          {/* ========================================================
              SECTION 1: NUTRITIONAL INFORMATION TABLE
              ======================================================== */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="p-1 rounded-lg bg-yellow-400 border border-black text-black">
                  <Flame className="w-3.5 h-3.5" />
                </span>
                <h3 className="font-black text-xs sm:text-sm uppercase tracking-wider text-black font-heading">
                  NUTRITIONAL INFORMATION
                </h3>
              </div>
              <span className="text-[9px] sm:text-[10px] font-extrabold text-gray-600 uppercase">
                Per 5g / 10g Serving
              </span>
            </div>

            {/* Responsive Table Wrapper */}
            <div className="overflow-x-auto rounded-2xl border-2 sm:border-3 border-black shadow-[3px_3px_0px_#000000] bg-white">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-black text-yellow-400 font-black uppercase text-[10px] sm:text-xs tracking-wider border-b-2 border-black">
                    <th className="py-2.5 px-3 sm:px-4">Nutrients</th>
                    <th className="py-2.5 px-3 sm:px-4 text-right">1 Scoop (5g)</th>
                    <th className="py-2.5 px-3 sm:px-4 text-right">2 Scoops (10g)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 font-bold text-gray-900 text-[11px] sm:text-xs">
                  {nutritionalData.map((row, idx) => (
                    <tr 
                      key={row.nutrient} 
                      className={idx % 2 === 0 ? 'bg-white hover:bg-yellow-50/60' : 'bg-gray-50/80 hover:bg-yellow-50/60'}
                    >
                      <td className="py-2 px-3 sm:px-4 font-black text-black">{row.nutrient}</td>
                      <td className="py-2 px-3 sm:px-4 text-right font-black text-gray-800">{row.scoop1}</td>
                      <td className="py-2 px-3 sm:px-4 text-right font-black text-blue-700">{row.scoop2}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* ========================================================
              SECTION 2: INGREDIENT / ACTIVE COMPOSITION TABLE
              ======================================================== */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="p-1 rounded-lg bg-blue-600 border border-black text-white">
                  <Zap className="w-3.5 h-3.5" />
                </span>
                <h3 className="font-black text-xs sm:text-sm uppercase tracking-wider text-black font-heading">
                  INGREDIENT / ACTIVE COMPOSITION
                </h3>
              </div>
              <span className="text-[9px] sm:text-[10px] font-extrabold text-blue-700 uppercase">
                100% Transparent Formula
              </span>
            </div>

            {/* Responsive Table Wrapper */}
            <div className="overflow-x-auto rounded-2xl border-2 sm:border-3 border-black shadow-[3px_3px_0px_#000000] bg-white">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-blue-700 text-white font-black uppercase text-[10px] sm:text-xs tracking-wider border-b-2 border-black">
                    <th className="py-2.5 px-3 sm:px-4">Ingredient</th>
                    <th className="py-2.5 px-3 sm:px-4 text-right">1 Scoop (5g)</th>
                    <th className="py-2.5 px-3 sm:px-4 text-right">2 Scoops (10g)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 font-bold text-gray-900 text-[11px] sm:text-xs">
                  {ingredientData.map((row, idx) => (
                    <tr 
                      key={row.name} 
                      className={idx % 2 === 0 ? 'bg-white hover:bg-blue-50/60' : 'bg-blue-50/30 hover:bg-blue-50/60'}
                    >
                      <td className="py-2.5 px-3 sm:px-4">
                        <span className="font-black text-black block">{row.name}</span>
                        <span className="text-[9px] text-gray-500 font-extrabold block">{row.role}</span>
                      </td>
                      <td className="py-2.5 px-3 sm:px-4 text-right font-black text-gray-800 align-top">{row.scoop1}</td>
                      <td className="py-2.5 px-3 sm:px-4 text-right font-black text-blue-700 align-top">{row.scoop2}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quality Guarantee Notice */}
          <div className="p-3 rounded-2xl bg-yellow-300 border-2 border-black shadow-[2px_2px_0px_#000000] flex items-center gap-2.5">
            <ShieldCheck className="w-6 h-6 text-black flex-shrink-0" />
            <div className="text-[10px] sm:text-xs font-black text-black leading-tight">
              <span>ZERO BANNED SUBSTANCES • NO HIDDEN BLENDS • 100% LABEL TRANSPARENCY</span>
              <span className="block font-bold text-gray-800 text-[9px] mt-0.5">Every batch is rigorously tested for potency, purity, and athlete performance.</span>
            </div>
          </div>

        </div>

        {/* Modal Sticky Footer CTA */}
        <div className="bg-white p-3.5 sm:p-4 border-t-3 sm:border-t-4 border-black flex flex-col sm:flex-row items-center justify-between gap-2.5 flex-shrink-0">
          <div className="flex items-center gap-2 text-xs font-black text-gray-900 text-center sm:text-left">
            <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
            <span>Includes <strong>Free Athlete Shaker</strong> with every tub!</span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenOrderModal('ROF PRE LEVEL 7', initialSize, initialFlavor, initialSize === '60 SERVINGS' ? '₹1,249' : '₹799');
              }}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black text-xs sm:text-sm uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_#000000] active:translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>ORDER NOW • {initialSize === '60 SERVINGS' ? '₹1,249' : '₹799'}</span>
              <ShoppingCart className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
