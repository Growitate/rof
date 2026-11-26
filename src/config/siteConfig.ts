// ROF Nutrition - Central Site Configuration

export const SITE_CONFIG = {
  brand: {
    name: 'ROF NUTRITION',
    tagline: 'REAL OVER FAKE',
    subTagline: 'PRE-WORKOUT WITH PROPER KNOWLEDGE',
    logo: '/assets/rof_logo.jpg',
  },
  contact: {
    // Phone configuration - replace everywhere consistently
    phoneDisplay: '+91 97738 81181',
    phoneClean: '+919773881181',
    phoneFormatted: '97738 81181',
    telLink: 'tel:+919773881181',
    whatsAppNumber: '919773881181',
    whatsAppBaseUrl: 'https://wa.me/919773881181',
  },
  social: {
    // Official Instagram Profiles
    instagramRof: {
      url: 'https://www.instagram.com/rofnutrition?igsi=cWJyazQxNXh0cTd5&utm_source=qr',
      handle: 'rofnutrition',
    },
    instagramFitboxx: {
      url: 'https://www.instagram.com/fitboxx_nutrition?igsi=cXp3dWJmeDZlZXlp',
      handle: 'fitboxx_nutrition',
    },
    // Direct link aliases
    instagramUrl: 'https://www.instagram.com/rofnutrition?igsi=cWJyazQxNXh0cTd5&utm_source=qr',
    instagramHandle: 'rofnutrition',
    instagramFitboxxUrl: 'https://www.instagram.com/fitboxx_nutrition?igsi=cXp3dWJmeDZlZXlp',
    instagramFitboxxHandle: 'fitboxx_nutrition',
  },
  promotions: {
    freeShakerShort: 'FREE SHAKER WITH EVERY PRE-WORKOUT',
    freeShakerAthlete: 'FREE SHAKER WITH EVERY PRE-WORKOUT — ATHLETE GRADE',
  },
  products: {
    preLevel7: {
      name: 'ROF PRE LEVEL 7',
      servings60: {
        id: '60-servings',
        label: '60 SERVINGS',
        mrp: 2499,
        discount: 1250,
        price: 1249,
        badge: 'BEST VALUE (50% OFF)',
        image: '/assets/product_tub_orange.png',
      },
      servings30: {
        id: '30-servings',
        label: '30 SERVINGS',
        mrp: 1499,
        discount: 700,
        price: 799,
        badge: 'POPULAR CHOICE',
        image: '/assets/product_tub_orange.png',
      },
    },
  },
  coupons: [
    {
      code: 'SHAKER',
      name: 'VIP ATHLETE OFFER',
      // The discount can be configured here easily without restructuring checkout
      // Default: special privilege coupon configured (e.g. 0 discount or custom flat/percentage discount when supplied)
      discountType: 'fixed', // 'fixed' | 'percentage' | 'special'
      discountValue: 0,
      description: 'Special SHAKER VIP Athlete Offer Applied!',
    },
  ],
};

export const getWhatsAppOrderLink = (params: {
  product: string;
  size: string;
  flavor: string;
  quantity: number;
  totalPrice: number;
  fullName: string;
  phone: string;
  address: string;
  couponCode?: string;
  couponDiscount?: number;
}) => {
  const couponText = params.couponCode 
    ? `\n🎟️ *Coupon Applied:* ${params.couponCode} (Discount: ₹${params.couponDiscount || 0})`
    : '';

  const message = 
`🔥 *NEW ROF NUTRITION ORDER* 🔥

👤 *CUSTOMER DETAILS:*
• *Name:* ${params.fullName.trim()}
• *Phone:* ${params.phone.trim()}
• *Address:* ${params.address.trim()}

📦 *ORDER DETAILS:*
• *Product:* ${params.product}
• *Serving Size:* ${params.size}
• *Flavor:* ${params.flavor}
• *Quantity:* ${params.quantity}
• *Bonus:* 🎁 FREE Shaker (Athlete Grade) Included!${couponText}
• *Total Payable:* ₹${params.totalPrice.toLocaleString()}

Please confirm availability and dispatch instructions. Thank you!`;

  return `${SITE_CONFIG.contact.whatsAppBaseUrl}?text=${encodeURIComponent(message)}`;
};
