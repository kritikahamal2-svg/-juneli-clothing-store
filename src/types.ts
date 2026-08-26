export type Screen = 
  | 'home'
  | 'shop'
  | 'new-in'
  | 'collections'
  | 'about'
  | 'contact'
  | 'product-detail'
  | 'journal';

export interface ProductColor {
  name: string;
  hex: string;
  bgClass?: string;
  borderClass?: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'outerwear' | 'dresses' | 'tops' | 'trousers' | 'knitwear' | 'shoes' | 'skirts';
  categoryLabel: string;
  price: number;
  description: string;
  mainImage: string;
  hoverImage?: string;
  galleryImages: string[];
  colors: ProductColor[];
  sizes: string[];
  availableSizes: string[];
  fabricCare: string[];
  deliveryReturns: string[];
  isNew?: boolean;
  featured?: boolean;
  completeLookIds?: string[];
  altText?: string;
}

export interface CartItem {
  id: string;
  product: Product;
  selectedColor: ProductColor;
  selectedSize: string;
  quantity: number;
}

export interface FilterState {
  categories: string[];
  sizes: string[];
  colors: string[];
  priceRange: [number, number];
  sortBy: 'featured' | 'price-low' | 'price-high' | 'newest';
}

export interface LookbookItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  aspectRatio: string;
  offsetClass?: string;
  description?: string;
  relatedProductId?: string;
}

export interface JournalArticle {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  readTime: string;
  image: string;
  excerpt: string;
  content: string[];
}
