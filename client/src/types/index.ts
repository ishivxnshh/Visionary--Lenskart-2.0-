// Types for Visionary Eyewear

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  series: string;
  price: number;
  originalPrice?: number;
  category: string;
  badge?: "limited" | "new" | "sale" | "bestseller" | "titanium";
  images: string[];
  hoverImage?: string;
  colors: ProductColor[];
  lensTypes: LensType[];
  rating: number;
  reviewCount: number;
  description: string;
  specs: ProductSpec[];
  inStock: boolean;
  stockCount?: number;
}

export interface ProductColor {
  name: string;
  hex: string;
  isActive?: boolean;
}

export interface LensType {
  id: string;
  name: string;
  icon: string;
  description?: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Category {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  slug: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatar: string;
  featured?: boolean;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selectedColor: ProductColor;
  selectedLens: LensType;
  hasPrescription: boolean;
}

export interface Order {
  id: string;
  date: string;
  status: "delivered" | "processing" | "shipped" | "cancelled";
  items: CartItem[];
  total: number;
  trackingNumber?: string;
}

export interface WishlistItem {
  id: string;
  product: Product;
  addedAt: string;
}

export interface FilterState {
  shapes: string[];
  materials: string[];
  lensTypes: string[];
  priceRange: [number, number];
  colors: string[];
  faceShape: string | null;
}

export interface SortOption {
  value: string;
  label: string;
}

export interface NavLink {
  href: string;
  label: string;
}
