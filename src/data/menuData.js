/**
 * DELHI HEART CAFE — EDITABLE MENU DATA
 * ======================================
 * All items and prices (₹XXX) are editable placeholders.
 * Update names, descriptions, veg/non-veg indicators, spice levels (0–3),
 * and prices before publishing.
 */

export const menuCategories = [
  { id: 'momos', label: 'Momos' },
  { id: 'fried-tandoori', label: 'Fried & Tandoori' },
  { id: 'rolls-snacks', label: 'Rolls & Snacks' },
  { id: 'chowmein-rice', label: 'Chowmein & Rice' },
  { id: 'beverages', label: 'Beverages' },
];

export const menuItems = [
  // MOMOS (Steamed & Pan-Fried)
  {
    id: 'momo-veg-steamed',
    category: 'momos',
    name: 'Classic Veg Steamed Momos',
    veg: true,
    description:
      'Delicate hand-pleated wrappers filled with finely chopped cabbage, carrot, ginger, and spring onion, served with in-house red chutney.',
    price: '₹XXX',
    spiceLevel: 1,
    imageKey: 'steamedVeg',
    isPlaceholder: true,
  },
  {
    id: 'momo-paneer-steamed',
    category: 'momos',
    name: 'Paneer Steamed Momos',
    veg: true,
    description:
      'Soft cottage cheese crumbled with fresh coriander, crushed black pepper, and aromatic spices, steamed to order.',
    price: '₹XXX',
    spiceLevel: 1,
    imageKey: 'steamedPaneer',
    isPlaceholder: true,
  },
  {
    id: 'momo-chicken-steamed',
    category: 'momos',
    name: 'Juicy Chicken Steamed Momos',
    veg: false,
    description:
      'Succulent minced chicken seasoned with garlic, ginger, and savoury broth, steamed until tender.',
    price: '₹XXX',
    spiceLevel: 2,
    imageKey: 'steamedChicken',
    isPlaceholder: true,
  },
  {
    id: 'momo-pan-fried',
    category: 'momos',
    name: 'Garlic Chilli Pan-Fried Momos',
    veg: true,
    description:
      'Crisp-bottomed momos tossed in a smoky roasted-garlic and red chilli reduction with toasted sesame.',
    price: '₹XXX',
    spiceLevel: 3,
    imageKey: 'panFriedMomos',
    isPlaceholder: true,
  },

  // FRIED & TANDOORI
  {
    id: 'momo-kurkure',
    category: 'fried-tandoori',
    name: 'Crispy Kurkure Momos',
    veg: true,
    description:
      'Crunchy spiced coating fried golden, paired with creamy dip and fiery Delhi-style chilli garlic chutney.',
    price: '₹XXX',
    spiceLevel: 2,
    imageKey: 'friedMomos',
    isPlaceholder: true,
  },
  {
    id: 'momo-tandoori',
    category: 'fried-tandoori',
    name: 'Smoky Tandoori Momos',
    veg: true,
    description:
      'Marinated in hung curd, Kashmiri red chilli, and roasted kasuri methi, char-finished with butter and chaat masala.',
    price: '₹XXX',
    spiceLevel: 3,
    imageKey: 'tandooriMomos',
    isPlaceholder: true,
  },
  {
    id: 'momo-afghani',
    category: 'fried-tandoori',
    name: 'Creamy Afghani Malai Momos',
    veg: true,
    description:
      'Velvety cashew-cream and white-pepper marinade, gently charred for a rich, mild, melt-in-mouth finish.',
    price: '₹XXX',
    spiceLevel: 1,
    imageKey: 'afghaniMomos',
    isPlaceholder: true,
  },
  {
    id: 'momo-peri-peri',
    category: 'fried-tandoori',
    name: 'Peri Peri Fried Chicken Momos',
    veg: false,
    description:
      'Golden-fried chicken momos dusted generously in zesty, spicy peri-peri seasoning.',
    price: '₹XXX',
    spiceLevel: 3,
    imageKey: 'friedMomos',
    isPlaceholder: true,
  },

  // ROLLS & SNACKS
  {
    id: 'roll-paneer-kathi',
    category: 'rolls-snacks',
    name: 'Paneer Tikka Kathi Roll',
    veg: true,
    description:
      'Char-grilled spiced paneer cubes, laccha onions, and mint chutney wrapped in a flaky griddled paratha.',
    price: '₹XXX',
    spiceLevel: 2,
    imageKey: 'kathiRoll',
    isPlaceholder: true,
  },
  {
    id: 'roll-chicken-kathi',
    category: 'rolls-snacks',
    name: 'Double Chicken Kathi Roll',
    veg: false,
    description:
      'Juicy masala chicken strips tossed with peppers and tangy chutneys inside a warm egg-layered paratha.',
    price: '₹XXX',
    spiceLevel: 2,
    imageKey: 'kathiRoll',
    isPlaceholder: true,
  },
  {
    id: 'snack-spring-roll',
    category: 'rolls-snacks',
    name: 'Crispy Veg Spring Rolls',
    veg: true,
    description:
      'Thin, crackly pastry rolls stuffed with wok-tossed julienned veggies and noodles, served with spicy dip.',
    price: '₹XXX',
    spiceLevel: 1,
    imageKey: 'springRoll',
    isPlaceholder: true,
  },

  // CHOWMEIN & RICE
  {
    id: 'noodle-delhi-chowmein',
    category: 'chowmein-rice',
    name: 'Old-Delhi Street Chowmein',
    veg: true,
    description:
      'High-flame wok-tossed noodles with crisp cabbage, capsicum, dark soy, and green chilli vinegar.',
    price: '₹XXX',
    spiceLevel: 2,
    imageKey: 'chowmein',
    isPlaceholder: true,
  },
  {
    id: 'noodle-chilli-garlic',
    category: 'chowmein-rice',
    name: 'Chilli Garlic Hakka Noodles',
    veg: true,
    description:
      'Bold burnt-garlic and crushed red chilli noodles finished with spring onion greens.',
    price: '₹XXX',
    spiceLevel: 3,
    imageKey: 'chowmein',
    isPlaceholder: true,
  },
  {
    id: 'rice-schezwan',
    category: 'chowmein-rice',
    name: 'Wok-Tossed Veg Fried Rice',
    veg: true,
    description:
      'Fluffy long-grain rice stir-fried on high heat with aromatic garlic, diced veggies, and light soy.',
    price: '₹XXX',
    spiceLevel: 2,
    imageKey: 'friedRice',
    isPlaceholder: true,
  },

  // BEVERAGES
  {
    id: 'bev-cold-coffee',
    category: 'beverages',
    name: 'Classic Thick Cold Coffee',
    veg: true,
    description:
      'Rich roasted coffee blended chilled and velvety smooth—an easy match for spicy tandoori momos.',
    price: '₹XXX',
    spiceLevel: 0,
    imageKey: 'coldCoffee',
    isPlaceholder: true,
  },
  {
    id: 'bev-masala-chai',
    category: 'beverages',
    name: 'Adrak Elaichi Masala Chai',
    veg: true,
    description:
      'Slow-brewed Assam tea infused with crushed ginger and green cardamom, served piping hot.',
    price: '₹XXX',
    spiceLevel: 0,
    imageKey: 'masalaChai',
    isPlaceholder: true,
  },
  {
    id: 'bev-mint-cooler',
    category: 'beverages',
    name: 'Fresh Mint & Lime Cooler',
    veg: true,
    description:
      'Muddled garden mint, fresh lime juice, and sparkling fizz over ice to cool the heat.',
    price: '₹XXX',
    spiceLevel: 0,
    imageKey: 'mintMojito',
    isPlaceholder: true,
  },
];
