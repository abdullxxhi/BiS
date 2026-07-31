import { Category, Product, StoreInfo, Testimonial } from '../types';

export const STORE_INFO: StoreInfo = {
  name: "Bi-Idhnillah Stores",
  tagline: "Quality Everyday Essentials for the Whole Family",
  address: "Agarawu Junction",
  cityStateZip: "Lagos Island, Nigeria",
  phone: "+2349082250296",
  email: "abdulsalamabdullahi003@gmail.com",
  hours: {
    weekday: "Monday – Friday: 8:30 AM – 7:30 PM",
    saturday: "Saturday: 9:00 AM – 8:00 PM",
    sunday: "Sunday: 10:00 AM – 5:00 PM"
  },
  // Clean embed URL for interactive map preview of Agarawu Junction, Lagos Island
  googleMapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.68536120531!2d3.387611314770289!3d6.4472409953356!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8b1a32a67e07%3A0xb3675f922616f06!2sAgarawu%20St%2C%20Lagos%20Island%2C%20Lagos!5e0!3m2!1sen!2sng!4v1680000000000!5m2!1sen!2sng"
};

export const CATEGORIES: Category[] = [
  {
    id: 'socks',
    name: 'Socks & Hosiery',
    description: 'Cushioned athletic, warm wool, dress, and daily ankle socks for all ages.',
    itemCount: 24,
    image: 'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?auto=format&fit=crop&q=80&w=800',
    iconName: 'Footprints'
  },
  {
    id: 'mens-underwear',
    name: "Men's Underwear",
    description: 'Breathable combed cotton boxers, sleek trunks, and athletic briefs.',
    itemCount: 18,
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=800',
    iconName: 'User'
  },
  {
    id: 'womens-underwear',
    name: "Women's Underwear",
    description: 'Ultra-soft seamless briefs, high-waist cotton panties, and wirefree comfort tops.',
    itemCount: 20,
    image: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&q=80&w=800',
    iconName: 'Heart'
  },
  {
    id: 'pants',
    name: 'Pants & Trousers',
    description: 'Durable stretch denim jeans, relaxed chinos, lounge joggers, and everyday trousers.',
    itemCount: 16,
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=800',
    iconName: 'Shirt'
  },
  {
    id: 'stationery',
    name: 'Stationery & Supplies',
    description: 'Hardcover notebooks, smooth gel pen packs, sticky notes, and school office supplies.',
    itemCount: 32,
    image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&q=80&w=800',
    iconName: 'BookOpen'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'All-Day Cushioned Cotton Ankle Socks (6-Pack)',
    category: 'socks',
    categoryLabel: 'Socks & Hosiery',
    price: 4500,
    originalPrice: 6000,
    rating: 4.8,
    reviewCount: 124,
    image: 'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?auto=format&fit=crop&q=80&w=800',
    isFeatured: true,
    inStock: true,
    description: 'Extra thick reinforced heel and toe for all-day comfort. Crafted with 85% combed cotton and moisture-wicking mesh ventilation.',
    features: ['100% Breathable Combed Cotton', 'Reinforced Heel & Toe Support', 'Non-slip Ribbed Cuff', '6 Pairs per Pack'],
    options: {
      sizes: ['S (Shoe 4-7)', 'M (Shoe 7.5-10)', 'L (Shoe 10.5-13)'],
      colors: ['Classic White', 'Solid Black', 'Assorted Neutral Grays']
    }
  },
  {
    id: 'prod-2',
    name: "Men's Ultra-Soft Cotton Boxer Briefs (3-Pack)",
    category: 'mens-underwear',
    categoryLabel: "Men's Underwear",
    price: 7500,
    originalPrice: 9000,
    rating: 4.9,
    reviewCount: 98,
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=800',
    isFeatured: true,
    inStock: true,
    description: 'No-ride-up leg design with soft micro-fiber waistband. Soft touch fabric that moves with you without irritation.',
    features: ['Tagless Comfort Band', 'Form-fitting Ergonomic Contour Pouch', 'Breathable Anti-chafing Fabric', 'Durable Stretch Cotton Blend'],
    options: {
      sizes: ['Small', 'Medium', 'Large', 'X-Large', '2X-Large'],
      colors: ['Navy / Charcoal / Black', 'Classic All Black']
    }
  },
  {
    id: 'prod-3',
    name: "Women's Seamless High-Waist Cotton Panties (5-Pack)",
    category: 'womens-underwear',
    categoryLabel: "Women's Underwear",
    price: 6500,
    originalPrice: 8000,
    rating: 4.7,
    reviewCount: 86,
    image: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&q=80&w=800',
    isFeatured: true,
    inStock: true,
    description: 'Full-coverage seamless panties with double-layer cotton crotch. Designed for smooth lines under dresses, skirts, and pants.',
    features: ['Invisible panty lines guarantee', '100% Natural Organic Cotton Lining', 'Gentle elastic waist with tummy smoothing', 'Machine washable & shrink resistant'],
    options: {
      sizes: ['S', 'M', 'L', 'XL', '2XL'],
      colors: ['Nude Multi-Tone', 'Pastel Blossom Pack', 'Monochrome Black & White']
    }
  },
  {
    id: 'prod-4',
    name: 'Everyday Flex Stretch Chino Pants',
    category: 'pants',
    categoryLabel: 'Pants & Trousers',
    price: 14500,
    originalPrice: 18000,
    rating: 4.9,
    reviewCount: 152,
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&q=80&w=800',
    isFeatured: true,
    isNew: true,
    inStock: true,
    description: 'Versatile straight-fit chino trousers with 4-way comfort stretch. Perfect for casual Fridays, family gatherings, or smart daily wear.',
    features: ['98% Twill Cotton, 2% Elastane Flex', 'Deep reinforced side pockets', 'Wrinkle-resistant fabric finish', 'Heavy-duty brass zipper button closure'],
    options: {
      sizes: ['30x30', '32x30', '32x32', '34x32', '36x32', '38x32'],
      colors: ['Khaki Beige', 'Midnight Navy', 'Olive Green', 'Charcoal Grey']
    }
  },
  {
    id: 'prod-5',
    name: 'Hardcover Executive Journal Notebook (A5)',
    category: 'stationery',
    categoryLabel: 'Stationery & Supplies',
    price: 3500,
    originalPrice: 4500,
    rating: 4.8,
    reviewCount: 110,
    image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&q=80&w=800',
    isFeatured: true,
    inStock: true,
    description: '192 lined pages of thick bleed-proof 100gsm cream paper. Features inner pocket band, ribbon bookmark, and durable leatherette cover.',
    features: ['100 GSM Premium Bleed-Proof Paper', 'Expandable Back Storage Pocket', 'Elastic Closure Band & Pen Loop', 'Lay-flat 180° Binding'],
    options: {
      colors: ['Classic Chestnut Brown', 'Royal Navy', 'Forest Emerald', 'Minimalist Black']
    }
  },
  {
    id: 'prod-6',
    name: 'Smooth Flow Precision Gel Pen Set (10-Pack)',
    category: 'stationery',
    categoryLabel: 'Stationery & Supplies',
    price: 2800,
    rating: 4.9,
    reviewCount: 78,
    image: 'https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?auto=format&fit=crop&q=80&w=800',
    isFeatured: true,
    inStock: true,
    description: '0.5mm fine tip quick-dry ink gel pens that write effortlessly without smudged lines. Essential for school homework, signing documents, and note taking.',
    features: ['0.5mm Fine Precision Ball Point', 'Smudge-free quick drying Japanese ink', 'Rubberized ergonomic comfort grip', '10 Pens included (8 Black + 2 Blue)'],
  },
  {
    id: 'prod-7',
    name: 'Heavyweight Winter Thermal Wool Crew Socks (3-Pack)',
    category: 'socks',
    categoryLabel: 'Socks & Hosiery',
    price: 5800,
    originalPrice: 7500,
    rating: 4.7,
    reviewCount: 64,
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=800',
    inStock: true,
    description: 'Thick cozy wool-blend socks built for chilly mornings, winter boots, and home lounging.',
    features: ['Warm Australian Merino Wool Blend', 'Cushioned terry footbed', 'High calf crew fit', 'Shrink resistant wash'],
    options: {
      sizes: ['M (Men 6-9 / Women 7-10)', 'L (Men 9.5-12 / Women 10.5+)'],
      colors: ['Nordic Pattern Multi', 'Earth Tone Browns']
    }
  },
  {
    id: 'prod-8',
    name: 'Classic Dark Wash Comfort Fit Denim Jeans',
    category: 'pants',
    categoryLabel: 'Pants & Trousers',
    price: 16500,
    originalPrice: 20000,
    rating: 4.8,
    reviewCount: 140,
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=800',
    isFeatured: true,
    inStock: true,
    description: 'Timeless 5-pocket denim pants woven with heavyweight ring-spun cotton and a hint of stretch for active mobility.',
    features: ['12.5 oz Ring-Spun Cotton Denim', 'Double-stitched stress seams', 'Classic relaxed straight leg fit', 'Authentic indigo wash finish'],
    options: {
      sizes: ['30x32', '32x32', '34x32', '36x32', '38x34'],
      colors: ['Deep Vintage Indigo', 'Black Denim', 'Medium Stonewash']
    }
  },
  {
    id: 'prod-9',
    name: "Women's Wire-Free Cotton Comfort Bralette",
    category: 'womens-underwear',
    categoryLabel: "Women's Underwear",
    price: 5500,
    originalPrice: 7000,
    rating: 4.6,
    reviewCount: 45,
    image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&q=80&w=800',
    inStock: true,
    description: 'Zero wires, soft double-layered cotton crop top bra providing natural gentle support for sleep, lounging, or home office days.',
    features: ['100% Wirefree soft design', 'Adjustable wide shoulder straps', 'Breathable cotton spandex blend', 'Removable lightweight padding'],
    options: {
      sizes: ['S (32B-34A)', 'M (34B-36A)', 'L (36B-38A)', 'XL (38B-40B)'],
      colors: ['Soft Cream', 'Heather Gray', 'Pure White', 'Blush Pink']
    }
  },
  {
    id: 'prod-10',
    name: 'Relaxed Fleece Lounge Sweatpants',
    category: 'pants',
    categoryLabel: 'Pants & Trousers',
    price: 10500,
    originalPrice: 13000,
    rating: 4.9,
    reviewCount: 118,
    image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&q=80&w=800',
    inStock: true,
    description: 'Super soft brushed fleece lining with adjustable drawstring waistband and elastic ankle cuffs.',
    features: ['Ultra-cozy 300 GSM Fleece', 'Deep side zipper pockets', 'Anti-pilling outer fabric', 'Pre-shrunk cotton polyester blend'],
    options: {
      sizes: ['S', 'M', 'L', 'XL', '2XL'],
      colors: ['Charcoal Gray', 'Jet Black', 'Oatmeal Heather']
    }
  },
  {
    id: 'prod-11',
    name: 'Sticky Notes & Page Marker Pad Organizer Set',
    category: 'stationery',
    categoryLabel: 'Stationery & Supplies',
    price: 2500,
    rating: 4.8,
    reviewCount: 52,
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&q=80&w=800',
    inStock: true,
    description: 'Assorted neon and pastel sticky note pads in various sizes with color index tab flags in a compact desk book organizer.',
    features: ['Over 400 total sticky notes', 'Strong residue-free adhesive', 'Includes mini index tab flags', 'Protective hardcover book case'],
  },
  {
    id: 'prod-12',
    name: "Men's Classic Pure Cotton Athletic Briefs (4-Pack)",
    category: 'mens-underwear',
    categoryLabel: "Men's Underwear",
    price: 6000,
    rating: 4.7,
    reviewCount: 67,
    image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&q=80&w=800',
    inStock: true,
    description: 'Traditional full-rise cotton briefs with secure leg openings for active movement and comfort all day.',
    features: ['100% Ring-Spun Cotton', 'Flexible elastic waist band', 'Traditional fly opening', '4 Briefs per package'],
    options: {
      sizes: ['M', 'L', 'XL', '2XL'],
      colors: ['White & Heather Mix']
    }
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Hajiya Fatima Bello',
    role: 'Local Resident & Regular Customer',
    comment: 'Bi-Idhnillah Stores is my top go-to store for my kids\' school stationery and everyday socks. The quality is always reliable, prices are reasonable, and the store owners treat everyone like family.',
    rating: 5,
    date: '2 weeks ago'
  },
  {
    id: 't-2',
    name: 'Rashid Al-Mansoor',
    role: 'Lagos Island Community Member',
    comment: 'I bought 3 pairs of flex chinos and several cotton sock packs. Fantastic durability! Same-day local pickup and delivery makes life so easy. May Allah bless their honest business.',
    rating: 5,
    date: '1 month ago'
  },
  {
    id: 't-3',
    name: 'Sarah Jenkins',
    role: 'Mom of Three',
    comment: 'Finding comfortable cotton underwear for my daughters and quality notebooks for school under one roof saved me hours. Highly recommend Bi-Idhnillah Stores for every household!',
    rating: 5,
    date: '3 weeks ago'
  }
];

export const WHY_SHOP_REASONS = [
  {
    id: 'reason-1',
    title: 'Affordable Everyday Prices',
    description: 'Honest, family-friendly pricing with no unnecessary markups, so you can stock up without breaking your budget.',
    iconName: 'Tag'
  },
  {
    id: 'reason-2',
    title: 'Durable Quality Materials',
    description: 'Carefully selected combed cottons, strong denim, and premium paper built for real daily wear and usage.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'reason-3',
    title: 'Fast Local Delivery & Pickup',
    description: 'Enjoy swift local delivery right to your doorstep or convenient store counter pickup on your schedule.',
    iconName: 'Truck'
  },
  {
    id: 'reason-4',
    title: 'Warm Family Service',
    description: 'Family-owned with heart. We care deeply about our neighbors and always welcome you with a warm smile.',
    iconName: 'HeartHandshake'
  }
];

export const STORE_STORY = {
  title: "A Family Tradition Built on Trust & Community",
  subtitle: "Serving households with quality everyday essentials for over 12 years.",
  paragraphs: [
    "Bi-Idhnillah Stores began as a modest neighborhood counter with a clear purpose: to make genuine, high-quality household essentials available to local families at fair and honest prices.",
    "Founded by the Abdus-Salam family over a decade ago, our store has grown into a trusted community favorite. From comfortable cotton socks and durable denim pants to school stationery and cozy undergarments, every item on our shelves is chosen with care as if for our own children and relatives.",
    "The name 'Bi-Idhnillah' means 'By the Will of God' — reminding us daily to operate with integrity, kindness, and gratitude. Whether you visit us in person or shop online, we promise top quality, warm service, and neighborly care."
  ],
  stats: [
    { label: "Years Serving Families", value: "12+" },
    { label: "Happy Regular Shoppers", value: "8,500+" },
    { label: "Essential Items in Stock", value: "500+" },
    { label: "Local Satisfaction Rate", value: "99.4%" }
  ]
};
