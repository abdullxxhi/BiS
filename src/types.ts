export type CategorySlug = 'all' | 'socks' | 'mens-underwear' | 'womens-underwear' | 'pants' | 'stationery';

export interface Category {
  id: CategorySlug;
  name: string;
  description: string;
  itemCount: number;
  image: string;
  iconName: string;
}

export interface Product {
  id: string;
  name: string;
  category: CategorySlug;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  isFeatured?: boolean;
  isNew?: boolean;
  inStock: boolean;
  description: string;
  features: string[];
  options?: {
    sizes?: string[];
    colors?: string[];
  };
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  comment: string;
  rating: number;
  date: string;
}

export interface StoreInfo {
  name: string;
  tagline: string;
  address: string;
  cityStateZip: string;
  phone: string;
  email: string;
  hours: {
    weekday: string;
    saturday: string;
    sunday: string;
  };
  googleMapEmbedUrl: string;
}
