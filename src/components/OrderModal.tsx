import React, { useState, useEffect } from 'react';
import { X, ShoppingBag, Send, User, Phone, MapPin, Check, Plus, Minus, Gift, Tag, Sparkles } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { SITE_CONFIG, getWhatsAppOrderLink } from '../config/siteConfig';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProduct?: string;
  initialSize?: string;
  initialFlavor?: string;
  initialPrice?: string;
}

export const OrderModal: React.FC<OrderModalProps> = ({
  isOpen,
  onClose,
  initialProduct = 'ROF PRE LEVEL 7',
  initialSize = '60 SERVINGS',
  initialFlavor = 'TANGY ORANGE',
}) => {
  // Form State
  const [fullName, setFullName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [size, setSize] = useState<string>(initialSize);
  const [flavor, setFlavor] = useState<string>(initialFlavor);
  const [quantity, setQuantity] = useState<number>(1);
  const [errorMsg, setErrorMsg] = useState<string>('');

  // Coupon State
  const [couponInput, setCouponInput] = useState<string>('');
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    name: string;
    discount: number;
    description: string;
  } | null>(null);
  const [couponError, setCouponError] = useState<string>('');
  const [couponSuccess, setCouponSuccess] = useState<string>('');

  useEffect(() => {
    if (initialSize) setSize(initialSize);
    if (initialFlavor) setFlavor(initialFlavor);
    setErrorMsg('');
    setCouponError('');
  }, [initialSize, initialFlavor, isOpen]);

  if (!isOpen) return null;

  const p60 = SITE_CONFIG.products.preLevel7.servings60;
  const p30 = SITE_CONFIG.products.preLevel7.servings30;

  // Active product item configuration
  const currentProductConfig = size === '60 SERVINGS' ? p60 : p30;
  const unitPrice = currentProductConfig.price;
  const unitMrp = currentProductConfig.mrp;
  
  const subtotalMrp = unitMrp * quantity;
  const subtotalSelling = unitPrice * quantity;
  const productDiscount = subtotalMrp - subtotalSelling;

  // Coupon discount calculation
  const couponDiscountAmount = appliedCoupon ? appliedCoupon.discount : 0;
  const finalPayable = Math.max(0, subtotalSelling - couponDiscountAmount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    setCouponSuccess('');

    const codeClean = couponInput.trim().toUpperCase();

    if (!codeClean) {
      setCouponError('Please enter a coupon code.');
      return;
    }

    if (appliedCoupon && appliedCoupon.code === codeClean) {
      setCouponError('This coupon is already applied.');
      return;
    }

    const matched = SITE_CONFIG.coupons.find(
      (c) => c.code.toUpperCase() === codeClean
    );

    if (matched) {
      let discount = 0;
      if (matched.discountType === 'fixed') {
        discount = matched.discountValue;
      } else if (matched.discountType === 'percentage') {
        discount = Math.round((subtotalSelling * matched.discountValue) / 100);
      }

      setAppliedCoupon({
        code: matched.code,
        name: matched.name,
        discount: discount,
        description: matched.description,
      });
      setCouponSuccess(`Coupon ${matched.code} applied successfully!`);
      setCouponInput('');
    } else {
      setCouponError('Invalid coupon code. Try code "SHAKER".');
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponSuccess('');
    setCouponError('');
  };

  const handleWhatsAppOrder = (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName.trim()) {
      setErrorMsg('Please enter your full name');
      return;
    }
    if (!phone.trim() || phone.trim().length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number');
      return;
    }
    if (!address.trim()) {
      setErrorMsg('Please enter your complete delivery address');
      return;
    }

    setErrorMsg('');

    const url = getWhatsAppOrderLink({
      product: initialProduct,
      size,
      flavor,
      quantity,
      totalPrice: finalPayable,
      fullName,
      phone,
      address,
      couponCode: appliedCoupon?.code,
      couponDiscount: appliedCoupon?.discount,
    });

    window.open(url, '_blank');
    onClose();
  };

  const flavorOptions = [
    { name: 'TANGY ORANGE', icon: '🍊', badgeBg: 'bg-orange-400' },
    { name: 'BLUEBERRY', icon: '🫐', badgeBg: 'bg-blue-400' },
    { name: 'FRUIT PUNCH', icon: '🍓', badgeBg: 'bg-red-400' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-fadeIn">
      
      {/* Modal Container */}
      <div className="bg-white border-4 border-black rounded-3xl w-full max-w-lg overflow-hidden shadow-[16px_16px_0px_#000000] text-black relative my-4 max-h-[92dvh] flex flex-col">
        
        {/* Cartoon Header */}
        <div className="bg-yellow-400 p-4 sm:p-5 border-b-4 border-black flex items-center justify-between relative overflow-hidden flex-shrink-0">
          <div className="absolute inset-0 bg-[radial-gradient(#000000_1.5px,transparent_1.5px)] [background-size:16px_16px] opacity-10 pointer-events-none" />

          <div className="flex items-center gap-2.5 sm:gap-3 relative z-10">
            <div className="p-2 sm:p-2.5 rounded-2xl bg-black text-white border-2 border-black shadow-[3px_3px_0px_#000000]">
              <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400" />
            </div>
            <div>
              <div className="inline-block bg-black text-yellow-400 text-[9px] sm:text-[10px] font-black uppercase px-2 py-0.5 rounded-md tracking-widest leading-none mb-0.5">
                DIRECT WHATSAPP CHECKOUT
              </div>
              <h3 className="font-black text-xl sm:text-2xl italic font-heading tracking-wide uppercase text-black leading-tight">
                ROF ORDER FORM
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            type="button"
            aria-label="Close modal"
            className="p-1.5 sm:p-2 rounded-xl bg-black text-white hover:bg-gray-800 border-2 border-black shadow-[2px_2px_0px_#000000] transition-colors relative z-10 active:scale-95"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Modal Form Body */}
        <form onSubmit={handleWhatsAppOrder} className="p-4 sm:p-5 space-y-4 bg-[#fffdf5] overflow-y-auto flex-grow">
          
          {errorMsg && (
            <div className="p-2.5 sm:p-3 rounded-xl bg-red-100 border-2 border-black text-red-700 text-xs font-black text-center shadow-[3px_3px_0px_#000000]">
              ⚠️ {errorMsg}
            </div>
          )}

          {/* Promotional Banner inside Checkout */}
          <div className="bg-gradient-to-r from-red-600 to-pink-600 text-white p-2.5 rounded-xl border-2 border-black flex items-center justify-between shadow-[2px_2px_0px_#000000]">
            <div className="flex items-center gap-1.5">
              <Gift className="w-4 h-4 text-yellow-300 animate-bounce flex-shrink-0" />
              <span className="text-[10px] sm:text-xs font-black uppercase tracking-wide">
                FREE SHAKER INCLUDED WITH YOUR ORDER!
              </span>
            </div>
            <span className="bg-yellow-300 text-black text-[9px] font-black px-1.5 py-0.5 rounded border border-black uppercase">
              ₹0 BONUS
            </span>
          </div>

          {/* STEP 1: Serving & Flavor Customization */}
          <div className="space-y-3 p-3.5 sm:p-4 rounded-2xl bg-white border-3 border-black shadow-[3px_3px_0px_#000000]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-black uppercase tracking-wider font-heading flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-full bg-yellow-400 text-black border border-black flex items-center justify-center text-[9px] font-black">1</span>
                <span>CHOOSE PACK & FLAVOR</span>
              </span>
            </div>

            {/* Serving Size Selection */}
            <div className="grid grid-cols-2 gap-2.5">
              {/* 60 Servings */}
              <button
                type="button"
                onClick={() => setSize('60 SERVINGS')}
                className={`p-2.5 sm:p-3 rounded-xl border-2 sm:border-3 border-black font-black text-left relative transition-all cursor-pointer ${
                  size === '60 SERVINGS'
                    ? 'bg-yellow-300 text-black shadow-[3px_3px_0px_#000000] scale-[1.02] ring-2 ring-black'
                    : 'bg-gray-50 hover:bg-gray-100 text-gray-700 shadow-[1.5px_1.5px_0px_#000000]'
                }`}
              >
                {size === '60 SERVINGS' && (
                  <div className="absolute -top-2 -right-1.5 bg-black text-yellow-400 p-0.5 rounded-full border border-black">
                    <Check className="w-3 h-3" />
                  </div>
                )}
                <span className="block text-[10px] font-black text-blue-900 uppercase">🔥 SAVE ₹1,250</span>
                <span className="block text-sm sm:text-base font-black uppercase text-black leading-tight">60 SERVINGS</span>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <span className="text-xs sm:text-sm font-black text-black">₹1,249</span>
                  <span className="text-[9px] text-gray-500 line-through">₹2,499</span>
                </div>
              </button>

              {/* 30 Servings */}
              <button
                type="button"
                onClick={() => setSize('30 SERVINGS')}
                className={`p-2.5 sm:p-3 rounded-xl border-2 sm:border-3 border-black font-black text-left relative transition-all cursor-pointer ${
                  size === '30 SERVINGS'
                    ? 'bg-yellow-300 text-black shadow-[3px_3px_0px_#000000] scale-[1.02] ring-2 ring-black'
                    : 'bg-gray-50 hover:bg-gray-100 text-gray-700 shadow-[1.5px_1.5px_0px_#000000]'
                }`}
              >
                {size === '30 SERVINGS' && (
                  <div className="absolute -top-2 -right-1.5 bg-black text-yellow-400 p-0.5 rounded-full border border-black">
                    <Check className="w-3 h-3" />
                  </div>
                )}
                <span className="block text-[10px] font-black text-gray-600 uppercase">STANDARD PACK</span>
                <span className="block text-sm sm:text-base font-black uppercase text-black leading-tight">30 SERVINGS</span>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <span className="text-xs sm:text-sm font-black text-black">₹799</span>
                  <span className="text-[9px] text-gray-500 line-through">₹1,499</span>
                </div>
              </button>
            </div>

            {/* Flavor Selection */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-gray-800 uppercase tracking-wider block">
                SELECT FLAVOR
              </label>
              <div className="grid grid-cols-3 gap-2">
                {flavorOptions.map((flv) => (
                  <button
                    key={flv.name}
                    type="button"
                    onClick={() => setFlavor(flv.name)}
                    className={`p-1.5 sm:p-2 rounded-xl border-2 border-black transition-all flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
                      flavor === flv.name
                        ? `${flv.badgeBg} text-black font-black shadow-[2px_2px_0px_#000000] scale-102`
                        : 'bg-gray-50 hover:bg-gray-100 text-gray-700 font-extrabold shadow-[1px_1px_0px_#000000]'
                    }`}
                  >
                    <span className="text-base sm:text-lg">{flv.icon}</span>
                    <span className="text-[9px] font-black tracking-tight text-center leading-none">{flv.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center justify-between pt-2 border-t border-gray-200">
              <span className="text-xs font-black text-black uppercase tracking-wider">QUANTITY</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-7 h-7 rounded-lg bg-black text-white hover:bg-gray-800 font-black flex items-center justify-center border-2 border-black shadow-[1.5px_1.5px_0px_#000000] active:scale-95 cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-base font-black w-6 text-center text-black">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-7 h-7 rounded-lg bg-black text-white hover:bg-gray-800 font-black flex items-center justify-center border-2 border-black shadow-[1.5px_1.5px_0px_#000000] active:scale-95 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>

          {/* STEP 2: Delivery Details */}
          <div className="space-y-2.5 p-3.5 sm:p-4 rounded-2xl bg-white border-3 border-black shadow-[3px_3px_0px_#000000]">
            <span className="text-xs font-black text-black uppercase tracking-wider font-heading flex items-center gap-1.5">
              <span className="w-4 h-4 rounded-full bg-yellow-400 text-black border border-black flex items-center justify-center text-[9px] font-black">2</span>
              <span>ENTER DELIVERY DETAILS</span>
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="space-y-0.5">
                <label className="text-[10px] font-black text-gray-800 uppercase tracking-wider flex items-center gap-1">
                  <User className="w-3 h-3 text-blue-600" />
                  <span>FULL NAME</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Rahul Sharma"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-gray-50 border-2 border-black focus:bg-white focus:border-blue-600 text-black text-sm sm:text-xs font-bold outline-none shadow-[1.5px_1.5px_0px_#000000] placeholder:text-gray-400 transition-all"
                />
              </div>

              <div className="space-y-0.5">
                <label className="text-[10px] font-black text-gray-800 uppercase tracking-wider flex items-center gap-1">
                  <Phone className="w-3 h-3 text-blue-600" />
                  <span>MOBILE NUMBER</span>
                </label>
                <input
                  type="tel"
                  placeholder="e.g. 9876543210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-gray-50 border-2 border-black focus:bg-white focus:border-blue-600 text-black text-sm sm:text-xs font-bold outline-none shadow-[1.5px_1.5px_0px_#000000] placeholder:text-gray-400 transition-all"
                />
              </div>
            </div>

            <div className="space-y-0.5">
              <label className="text-[10px] font-black text-gray-800 uppercase tracking-wider flex items-center gap-1">
                <MapPin className="w-3 h-3 text-blue-600" />
                <span>DELIVERY ADDRESS</span>
              </label>
              <textarea
                rows={2}
                placeholder="House / Flat No., Building, Area, City, Pincode"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-gray-50 border-2 border-black focus:bg-white focus:border-blue-600 text-black text-sm sm:text-xs font-bold outline-none shadow-[1.5px_1.5px_0px_#000000] placeholder:text-gray-400 resize-none transition-all"
              />
            </div>
          </div>

          {/* STEP 3: Coupon Code Input */}
          <div className="p-3 rounded-2xl bg-white border-2 border-black shadow-[2px_2px_0px_#000000] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] sm:text-xs font-black text-black uppercase tracking-wider font-heading flex items-center gap-1">
                <Tag className="w-3.5 h-3.5 text-blue-600" />
                <span>HAVE A COUPON CODE?</span>
              </span>
              {!appliedCoupon && (
                <span className="text-[9px] font-bold text-gray-500">
                  Try code: <strong className="text-black">SHAKER</strong>
                </span>
              )}
            </div>

            {!appliedCoupon ? (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Enter code (e.g. SHAKER)"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  className="flex-grow px-3 py-1.5 rounded-xl bg-gray-50 border-2 border-black text-xs font-black uppercase text-black placeholder:text-gray-400 outline-none shadow-[1px_1px_0px_#000000] focus:bg-white focus:border-blue-600"
                />
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="px-3.5 py-1.5 rounded-xl bg-black hover:bg-gray-800 text-yellow-400 font-black text-xs uppercase border-2 border-black shadow-[2px_2px_0px_#000000] active:scale-95 transition-all cursor-pointer flex-shrink-0"
                >
                  APPLY
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-between p-2 rounded-xl bg-green-100 border border-green-700 text-green-900 text-xs font-black">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-green-700" />
                  <span>Coupon <strong>{appliedCoupon.code}</strong> Applied!</span>
                </div>
                <button
                  type="button"
                  onClick={handleRemoveCoupon}
                  className="text-[10px] text-red-600 hover:text-red-800 underline uppercase ml-2 font-black cursor-pointer"
                >
                  Remove
                </button>
              </div>
            )}

            {couponError && (
              <p className="text-[10px] font-black text-red-600">
                ❌ {couponError}
              </p>
            )}
            {couponSuccess && !appliedCoupon && (
              <p className="text-[10px] font-black text-green-600">
                ✅ {couponSuccess}
              </p>
            )}
          </div>

          {/* COMPACT TOTAL AMOUNT & SUMMARY BOX (Requirement #16) */}
          <div className="space-y-2.5 pt-0.5">
            <div className="bg-yellow-300 p-3 rounded-2xl border-3 border-black shadow-[3px_3px_0px_#000000] flex flex-col gap-1.5">
              
              {/* Compact Breakdown */}
              <div className="flex items-center justify-between text-[11px] font-bold text-gray-800 pb-1 border-b border-black/20">
                <span>{quantity}x {initialProduct} ({size})</span>
                <span>₹{subtotalSelling.toLocaleString()}</span>
              </div>

              {/* Bonus Shaker line item */}
              <div className="flex items-center justify-between text-[10px] font-extrabold text-red-700">
                <span className="flex items-center gap-1">
                  <Gift className="w-3 h-3 text-red-600" />
                  <span>FREE Athlete Shaker Bonus</span>
                </span>
                <span className="bg-white px-1.5 py-0.2 rounded border border-black text-black">FREE (₹0)</span>
              </div>

              {/* Coupon line item if applied */}
              {appliedCoupon && appliedCoupon.discount > 0 && (
                <div className="flex items-center justify-between text-[10px] font-extrabold text-green-800">
                  <span>Coupon ({appliedCoupon.code}) Discount</span>
                  <span>-₹{appliedCoupon.discount.toLocaleString()}</span>
                </div>
              )}

              {/* Compact Final Total */}
              <div className="flex items-center justify-between pt-0.5">
                <div>
                  <span className="text-[9px] font-black text-black uppercase tracking-wider block">FINAL PAYABLE AMOUNT</span>
                  <span className="text-[10px] font-black text-blue-900 leading-tight">{flavor}</span>
                </div>
                <span className="text-2xl sm:text-3xl font-black text-black italic font-heading tracking-wide">
                  ₹{finalPayable.toLocaleString()}
                </span>
              </div>

            </div>

            {/* Confirm on WhatsApp Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-black font-black py-3 sm:py-3.5 px-4 rounded-2xl border-3 border-black shadow-[4px_4px_0px_#000000] hover:shadow-[6px_6px_0px_#000000] flex items-center justify-center gap-2 text-sm sm:text-base tracking-wider uppercase transition-all transform active:translate-y-0.5 cursor-pointer min-h-[46px]"
            >
              <WhatsAppIcon className="w-5 h-5 text-black" />
              <span>CONFIRM ORDER ON WHATSAPP!</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
