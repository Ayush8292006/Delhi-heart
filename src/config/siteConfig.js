/**
 * DELHI HEART CAFE — CENTRAL SITE CONFIGURATION
 * ==============================================
 * Edit all business contact info, hours, social links, ordering links,
 * stats counters, and customer reviews here in one place.
 *
 * NOTE: Values marked [Editable Placeholder] should be replaced with
 * the café's verified details before going live.
 */

export const siteConfig = {
  brand: {
    name: 'Delhi Heart Cafe',
    hindiName: 'दिल्ली हार्ट कैफे',
    tagline: "Delhi's Heart, Steamed to Perfection.",
    shortTagline: 'Old-Delhi street-food soul, served warm.',
    copyrightYear: 2026,
  },

  address: {
    line1: 'H 27, Bhagat Singh Rd',
    line2: 'Chander Nagar, Krishna Nagar',
    cityStatePin: 'Delhi 110051',
    full: 'H 27, Bhagat Singh Rd, Chander Nagar, Krishna Nagar, Delhi 110051',
    mapsQuery: 'H+27,+Bhagat+Singh+Rd,+Chander+Nagar,+Krishna+Nagar,+Delhi+110051',
    mapsEmbedUrl:
      'https://www.google.com/maps?q=H+27,+Bhagat+Singh+Rd,+Chander+Nagar,+Krishna+Nagar,+Delhi+110051&output=embed',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=H+27,+Bhagat+Singh+Rd,+Chander+Nagar,+Krishna+Nagar,+Delhi+110051',
  },

  // [Editable Placeholders] — Replace with verified café details
  contact: {
    phoneDisplay: '+91 98XXX XXXXX',
    phoneHref: 'tel:+919800000000',
    whatsappNumber: '919800000000',
    whatsappMessage:
      'Hi Delhi Heart Cafe! I would like to enquire about an order / table.',
    email: 'hello@delhiheartcafe.example',
    isPlaceholder: true,
  },

  // [Editable Placeholders] — Replace with actual operating hours
  hours: [
    { days: 'Monday – Friday', time: '12:00 PM – 11:00 PM (Placeholder)' },
    { days: 'Saturday – Sunday', time: '11:30 AM – 11:30 PM (Placeholder)' },
  ],

  // [Editable Placeholders] — Replace with live aggregator & social URLs
  links: {
    orderOnline: '#order-options',
    zomatoUrl: 'https://www.zomato.com',
    swiggyUrl: 'https://www.swiggy.com',
    instagramUrl: 'https://www.instagram.com',
    instagramHandle: '@delhiheartcafe',
    facebookUrl: 'https://www.facebook.com',
    isPlaceholder: true,
  },

  services: ['Dine-in', 'Kerbside Pickup', 'Delivery'],

  // [Editable Placeholders] — Update with real café milestones
  stats: [
    {
      id: 'varieties',
      value: 24,
      suffix: '+',
      label: 'Momo Varieties',
      note: 'Placeholder',
    },
    {
      id: 'plates',
      value: 15,
      suffix: 'K+',
      label: 'Plates Served',
      note: 'Placeholder',
    },
    {
      id: 'chutneys',
      value: 4,
      suffix: '',
      label: 'In-House Chutneys',
      note: 'Placeholder',
    },
    {
      id: 'prepTime',
      value: 12,
      suffix: ' min',
      label: 'Avg. Fresh Prep',
      note: 'Placeholder',
    },
  ],

  // [Editable Placeholders] — Replace with verified customer reviews
  reviews: [
    {
      id: 'rev-1',
      name: 'Rohan M.',
      area: 'Krishna Nagar',
      rating: 5,
      quote:
        'Steaming hot momos with that bold, garlicky red chutney you only find in Delhi—served in a clean, cosy space where you actually want to sit and hang out.',
      orderNote: 'Ordered: Steamed & Tandoori Momos',
      isPlaceholder: true,
    },
    {
      id: 'rev-2',
      name: 'Priya S.',
      area: 'Chander Nagar',
      rating: 5,
      quote:
        'Picked up Afghani momos and veg chowmein on the way home. Kerbside pickup was quick, packaging kept everything piping hot, and the flavours hit the spot.',
      orderNote: 'Ordered: Afghani Momos & Chowmein',
      isPlaceholder: true,
    },
    {
      id: 'rev-3',
      name: 'Aman K.',
      area: 'East Delhi',
      rating: 5,
      quote:
        'Great evening vibe with friends. Crisp outer crunch on the fried momos, generous filling inside, and warm service without the usual street-side rush.',
      orderNote: 'Ordered: Kurkure Momos & Cold Coffee',
      isPlaceholder: true,
    },
  ],
};

export function getWhatsAppUrl(customMessage) {
  const msg = encodeURIComponent(
    customMessage || siteConfig.contact.whatsappMessage
  );
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${msg}`;
}
