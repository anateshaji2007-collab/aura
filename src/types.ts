export type ToyCategory =
  | 'featured'
  | 'wooden-tactile'
  | 'stem-puzzles'
  | 'soft-sensory'
  | 'gift-sets';

export type ProductCategory = Exclude<ToyCategory, 'featured'>;

export type AgeGroup = 'all' | '0-2' | '3-5' | '6-9' | '10+';

export type PriceRange = 'all' | 'under-1500' | '1500-3000' | 'over-3000';

export type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'rating-desc'
  | 'newest';

export type ToyArtworkId =
  | 'rainbow-arch'
  | 'balance-train'
  | 'nesting-blocks'
  | 'marble-track'
  | 'solar-orrery'
  | 'tangram-folio'
  | 'linen-bunny'
  | 'sensory-rings'
  | 'cloud-mobile'
  | 'toddler-gift-box'
  | 'explorer-bundle'
  | 'studio-architect';

export interface ToySwatch {
  id: string;
  name: string;
  hex: string;
  palette: {
    primary: string;
    secondary: string;
    accent: string;
    warm: string;
    light: string;
  };
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  categoryLabel: string;
  ageGroup: Exclude<AgeGroup, 'all'>;
  ageLabel: string;
  priceInr: number;
  compareAtInr?: number;
  rating: number;
  reviewCount: number;
  isBestseller: boolean;
  isNew: boolean;
  tag?: string;
  artworkId: ToyArtworkId;
  materialNote: string;
  safetyNote: string;
  dimensions: string;
  weight: string;
  pieceCount: string;
  finish: string;
  description: string;
  playBenefits: string[];
  careNote: string;
  swatches: ToySwatch[];
  bundleIncludes?: string[];
}

export interface CartItem {
  productId: string;
  swatchId: string;
  quantity: number;
}

export interface FilterState {
  category: ToyCategory;
  ageGroup: AgeGroup;
  priceRange: PriceRange;
  sortBy: SortOption;
  searchQuery: string;
  wishlistOnly: boolean;
}

export interface BagSummary {
  itemCount: number;
  subtotal: number;
  freeShippingThreshold: number;
  shippingFee: number;
  amountToFreeShipping: number;
  freeShippingProgress: number;
  qualifiesForFreeShipping: boolean;
  total: number;
}

export interface ReviewItem {
  id: string;
  author: string;
  location: string;
  childAge: string;
  toyName: string;
  rating: number;
  quote: string;
  verifiedDate: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SafetyStandard {
  id: string;
  title: string;
  code: string;
  summary: string;
}
