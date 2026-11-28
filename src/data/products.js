// HORVEX Product Catalogue — 4 Categories: Watches, Sunglasses, Rings, Bracelets
// Every image is a verified 200 OK masculine product image on Unsplash

export const products = [

  // =========================================================
  // WATCHES (6 products)
  // =========================================================
  {
    id: 'hrv-001',
    name: 'Aethelgard Royal Chronograph',
    category: 'Watches',
    subcategory: 'Chronographs',
    collection: 'Chronograph Series',
    price: 4850,
    originalPrice: 5400,
    images: [
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Column-wheel chronograph with champagne sunburst dial.',
    description: 'The Aethelgard Royal Chronograph is built around our in-house Calibre HX-8201. The 41mm 316L stainless steel case is hand-polished with 18k champagne gold accents and a 65-hour power reserve.',
    specs: {
      case: '41mm 316L Stainless Steel',
      movement: 'Calibre HX-8201 Automatic',
      glass: 'Double-domed Sapphire Crystal',
      waterResistance: '100m',
      strap: 'Italian Calfskin Leather'
    },
    inStock: true, stockCount: 8,
    isBestSeller: true, isNew: false, featured: true,
    rating: 4.9, reviewsCount: 38
  },
  {
    id: 'hrv-002',
    name: 'Vanguard Tourbillon Obsidian',
    category: 'Watches',
    subcategory: 'High Complications',
    collection: 'High Complications',
    price: 12400,
    originalPrice: null,
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Open-worked flying tourbillon in DLC anthracite with titanium dial.',
    description: 'A 60-second flying tourbillon at 6 o\'clock, offset by ruthenium-treated bridges. Hand-beveled chamfers visible through exhibition caseback.',
    specs: {
      case: '42mm Grade 5 Titanium with DLC',
      movement: 'Calibre HX-900 Manual Wind Tourbillon',
      glass: 'Sapphire Crystal Front & Back',
      waterResistance: '50m',
      strap: 'Vulcanized Rubber'
    },
    inStock: true, stockCount: 3,
    isBestSeller: true, isNew: true, featured: true,
    rating: 5.0, reviewsCount: 14
  },
  {
    id: 'hrv-003',
    name: 'Nautilus Deep Marine Chrono',
    category: 'Watches',
    subcategory: 'Diving & Sports',
    collection: 'Chronograph Series',
    price: 3950,
    originalPrice: 4300,
    images: [
      'https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: '300m dive chronograph with unidirectional ceramic bezel.',
    description: 'Built for professional divers. Features a helium escape valve, Super-LumiNova BGW9 indices, and an ultra-legible matte dial on a solid steel bracelet.',
    specs: {
      case: '43mm Brushed 316L Steel',
      movement: 'Calibre HX-750 COSC Chronometer',
      glass: 'Beveled Sapphire Crystal',
      waterResistance: '300m',
      strap: 'Steel Link Bracelet with Diver Extension'
    },
    inStock: true, stockCount: 12,
    isBestSeller: true, isNew: false, featured: true,
    rating: 4.9, reviewsCount: 47
  },
  {
    id: 'hrv-004',
    name: 'Monolith Minimalist Black',
    category: 'Watches',
    subcategory: 'Minimalist',
    collection: 'Chronograph Series',
    price: 2650,
    originalPrice: null,
    images: [
      'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Ultra-thin 6.8mm Bauhaus-inspired watch with champagne indices.',
    description: 'Stripped back to pure geometry. Hand-applied batons and faceted dauphine hands on an all-black dial. The thinnest watch in our collection at 6.8mm.',
    specs: {
      case: '38mm Ultra-slim Surgical Steel',
      movement: 'Calibre HX-320 Ultra-thin Automatic',
      glass: 'Flat Sapphire Crystal',
      waterResistance: '30m',
      strap: 'Full-grain Black Leather'
    },
    inStock: true, stockCount: 15,
    isBestSeller: false, isNew: true, featured: true,
    rating: 4.7, reviewsCount: 19
  },
  {
    id: 'hrv-005',
    name: 'Sovereign GMT Carbon',
    category: 'Watches',
    subcategory: 'Chronographs',
    collection: 'Chronograph Series',
    price: 5400,
    originalPrice: 5900,
    images: [
      'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Forged carbon case with dual-time GMT and ceramic bezel.',
    description: 'Built for travellers who need two time zones at a glance. Forged carbon and titanium case with high-contrast luminescent markers.',
    specs: {
      case: '43mm Forged Carbon & Titanium',
      movement: 'Calibre HX-640 GMT Chronometer',
      glass: 'Domed Sapphire Crystal',
      waterResistance: '200m',
      strap: 'FKM Rubber Strap'
    },
    inStock: true, stockCount: 7,
    isBestSeller: true, isNew: false, featured: true,
    rating: 4.9, reviewsCount: 31
  },
  {
    id: 'hrv-006',
    name: 'Apex Skeleton Automatic',
    category: 'Watches',
    subcategory: 'High Complications',
    collection: 'High Complications',
    price: 9800,
    originalPrice: 10800,
    images: [
      'https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Fully skeletonized movement with Geneva stripes and open perlage.',
    description: 'Every gram of excess metal carved away to show the pulsing balance wheel and escapement through the open dial. Finished with Geneva stripes.',
    specs: {
      case: '41.5mm Satin Titanium',
      movement: 'Calibre HX-850 Openwork',
      glass: 'Dual Sapphire Crystals',
      waterResistance: '50m',
      strap: 'Nubuck Leather'
    },
    inStock: true, stockCount: 3,
    isBestSeller: false, isNew: false, featured: false,
    rating: 5.0, reviewsCount: 11
  },

  // =========================================================
  // SUNGLASSES (2 products)
  // =========================================================
  {
    id: 'hrv-007',
    name: 'Titanium Navigator Sunglasses',
    category: 'Sunglasses',
    subcategory: "Men's Sunglasses",
    collection: 'Eyewear',
    price: 480,
    originalPrice: 540,
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Japanese beta-titanium aviators with polarized lenses.',
    description: 'An 18-gram featherlight frame engineered from Japanese beta-titanium. Polarized lenses with 100% UV400 protection. Temple tips inspired by watch crowns.',
    specs: {
      frame: 'Japanese Beta-Titanium',
      lenses: 'Polarized Category 3 (100% UV400)',
      hinges: 'Screwless Friction Barrel',
      case: 'Italian Vachetta Leather Hard Case'
    },
    inStock: true, stockCount: 12,
    isBestSeller: true, isNew: true, featured: true,
    rating: 4.9, reviewsCount: 31
  },
  {
    id: 'hrv-008',
    name: 'Matte Obsidian Wayfarer',
    category: 'Sunglasses',
    subcategory: "Men's Sunglasses",
    collection: 'Eyewear',
    price: 420,
    originalPrice: null,
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Bio-acetate wayfarer with titanium core and charcoal lenses.',
    description: 'Cut from 8mm thick Italian Mazzucchelli acetate, tumbled 72 hours for an ultra-smooth matte finish. Solid charcoal G15 polarized lenses.',
    specs: {
      frame: 'Bio-Acetate & Titanium Core',
      lenses: 'Solid Charcoal G15 Polarized',
      dimensions: '52-19-145mm',
      case: 'Hard Shell with Microfiber Cloth'
    },
    inStock: true, stockCount: 15,
    isBestSeller: false, isNew: false, featured: false,
    rating: 4.8, reviewsCount: 26
  },

  // =========================================================
  // RINGS — plain round band rings only (3 products)
  // =========================================================
  {
    id: 'hrv-009',
    name: 'Matte Tungsten Band Ring',
    category: 'Rings',
    subcategory: "Men's Rings",
    collection: 'Men\'s Rings',
    price: 380,
    originalPrice: 440,
    images: [
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Scratch-proof matte tungsten carbide band with beveled edges.',
    description: 'Forged for a lifetime. Ultra-dense tungsten carbide band with a satin matte finish and clean beveled mirror edges. Plain, round, no stones.',
    specs: {
      material: 'Ultra-Dense Tungsten Carbide',
      width: '8mm',
      profile: 'Comfort-fit Interior',
      finish: 'Brushed Matte with Beveled Edges'
    },
    inStock: true, stockCount: 16,
    isBestSeller: true, isNew: false, featured: true,
    rating: 4.9, reviewsCount: 28
  },
  {
    id: 'hrv-010',
    name: 'Titanium Flat Band Ring',
    category: 'Rings',
    subcategory: "Men's Rings",
    collection: 'Men\'s Rings',
    price: 340,
    originalPrice: null,
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1622398925373-3f91b1e275f5?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Lightweight hypoallergenic solid titanium flat band.',
    description: 'CNC-milled from solid aerospace titanium. Completely plain and round, with a clean satin finish. Lightweight and hypoallergenic.',
    specs: {
      material: 'Aerospace Grade 5 Titanium',
      width: '6mm',
      profile: 'Flat Band, Comfort-fit',
      finish: 'Satin Brushed'
    },
    inStock: true, stockCount: 18,
    isBestSeller: false, isNew: true, featured: false,
    rating: 4.7, reviewsCount: 21
  },
  {
    id: 'hrv-011',
    name: 'Black DLC Steel Band Ring',
    category: 'Rings',
    subcategory: "Men's Rings",
    collection: 'Men\'s Rings',
    price: 310,
    originalPrice: 360,
    images: [
      'https://images.unsplash.com/photo-1622398925373-3f91b1e275f5?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Plain round 316L steel band with matte black DLC coating.',
    description: 'A clean, round 316L stainless steel band finished in a matte black Diamond-Like Carbon coating. Scratch-resistant and bold without any stones or ornament.',
    specs: {
      material: '316L Stainless Steel with DLC',
      width: '7mm',
      profile: 'Round Band, Comfort-fit',
      finish: 'Matte Black DLC'
    },
    inStock: true, stockCount: 20,
    isBestSeller: false, isNew: false, featured: false,
    rating: 4.8, reviewsCount: 17
  },

  // =========================================================
  // BRACELETS — black thread/cord style (3 products)
  // =========================================================
  {
    id: 'hrv-012',
    name: 'Black Cord Shackle Bracelet',
    category: 'Bracelets',
    subcategory: "Men's Bracelets",
    collection: 'Men\'s Bracelets',
    price: 160,
    originalPrice: 190,
    images: [
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Black marine cord bracelet with stainless steel shackle clasp.',
    description: 'High-tensile black braided cord with a functional stainless steel shackle clasp. Saltwater resistant and built to last. Simple and clean.',
    specs: {
      material: 'Black Marine Cord',
      hardware: '316L Stainless Steel Shackle',
      width: '5mm',
      finish: 'Weatherproof & Saltwater Resistant'
    },
    inStock: true, stockCount: 20,
    isBestSeller: true, isNew: false, featured: true,
    rating: 4.8, reviewsCount: 27
  },
  {
    id: 'hrv-013',
    name: 'Black Thread Wrap Bracelet',
    category: 'Bracelets',
    subcategory: "Men's Bracelets",
    collection: 'Men\'s Bracelets',
    price: 95,
    originalPrice: null,
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Double-wrap black waxed thread bracelet with a brass slide closure.',
    description: 'Waxed black thread double-wrapped and secured with a simple brass slide adjuster. Minimal and versatile — wears well alone or stacked.',
    specs: {
      material: 'Waxed Black Cotton Thread',
      hardware: 'Brass Slide Adjuster',
      width: '3mm double wrap',
      finish: 'Waxed Water-resistant Coating'
    },
    inStock: true, stockCount: 30,
    isBestSeller: false, isNew: true, featured: false,
    rating: 4.6, reviewsCount: 42
  },
  {
    id: 'hrv-014',
    name: 'Black Leather Cord Bracelet',
    category: 'Bracelets',
    subcategory: "Men's Bracelets",
    collection: 'Men\'s Bracelets',
    price: 130,
    originalPrice: 160,
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Round black leather cord bracelet with a magnetic steel clasp.',
    description: 'Full-grain round black leather cord finished with a strong neodymium magnetic clasp in polished steel. Clean and understated.',
    specs: {
      material: 'Round Full-Grain Black Leather Cord',
      clasp: 'Neodymium Magnetic Steel Clasp',
      diameter: '4mm round cord',
      finish: 'Natural Matte'
    },
    inStock: true, stockCount: 22,
    isBestSeller: false, isNew: true, featured: false,
    rating: 4.7, reviewsCount: 19
  }
];

// Collections shown on homepage (all 100% verified 200 OK masculine images)
export const collections = [
  {
    id: 'col-watches',
    name: 'Watches',
    tagline: 'Swiss Mechanical Timepieces',
    description: 'Chronographs, tourbillons, dive watches and minimalist automatics.',
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=80',
    filterCategory: 'Watches',
    link: '/shop?category=Watches'
  },
  {
    id: 'col-sunglasses',
    name: 'Sunglasses',
    tagline: 'Precision Eyewear for Men',
    description: 'Titanium and acetate frames with polarized UV400 lenses.',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80',
    filterCategory: 'Sunglasses',
    link: '/shop?category=Sunglasses'
  },
  {
    id: 'col-rings',
    name: 'Rings',
    tagline: 'Plain Band Rings for Men',
    description: 'Tungsten, titanium and steel plain round bands. No stones, no fuss.',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80',
    filterCategory: 'Rings',
    link: '/shop?category=Rings'
  },
  {
    id: 'col-bracelets',
    name: 'Bracelets',
    tagline: 'Black Cord & Thread Bracelets',
    description: 'Simple black cord, thread and leather bracelets with clean hardware.',
    image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=900&q=80',
    filterCategory: 'Bracelets',
    link: '/shop?category=Bracelets'
  }
];
