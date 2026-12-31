import {
  FREE_SHIPPING_THRESHOLD_INR,
  STANDARD_SHIPPING_FEE_INR,
} from '../data/catalog';
import type {
  BagSummary,
  CartItem,
  FilterState,
  Product,
  ToyCategory,
} from '../types';

export const STORAGE_KEY = 'aura_storefront_state_v1';

const VALID_CATEGORIES: ToyCategory[] = [
  'featured',
  'wooden-tactile',
  'stem-puzzles',
  'soft-sensory',
  'gift-sets',
];

export const DEFAULT_FILTERS: FilterState = {
  category: 'featured',
  ageGroup: 'all',
  priceRange: 'all',
  sortBy: 'featured',
  searchQuery: '',
  wishlistOnly: false,
};

export function formatINR(amount: number): string {
  const rounded = Math.round(amount);
  return `₹${rounded.toLocaleString('en-IN')}`;
}

export function filterAndSortProducts(
  products: Product[],
  filters: FilterState,
  wishlistIds: string[],
): Product[] {
  const query = filters.searchQuery.trim().toLowerCase();
  const wishlistSet = new Set(wishlistIds);

  const filtered = products.filter((product) => {
    if (filters.category !== 'featured' && product.category !== filters.category) {
      return false;
    }

    if (filters.ageGroup !== 'all' && product.ageGroup !== filters.ageGroup) {
      return false;
    }

    if (filters.priceRange === 'under-1500' && product.priceInr >= 1500) {
      return false;
    }
    if (
      filters.priceRange === '1500-3000' &&
      (product.priceInr < 1500 || product.priceInr > 3000)
    ) {
      return false;
    }
    if (filters.priceRange === 'over-3000' && product.priceInr <= 3000) {
      return false;
    }

    if (filters.wishlistOnly && !wishlistSet.has(product.id)) {
      return false;
    }

    if (query.length > 0) {
      const haystack = [
        product.name,
        product.subtitle,
        product.categoryLabel,
        product.ageLabel,
        product.materialNote,
        product.safetyNote,
        product.description,
        ...product.playBenefits,
      ]
        .join(' ')
        .toLowerCase();

      if (!haystack.includes(query)) {
        return false;
      }
    }

    return true;
  });

  const sorted = [...filtered];
  switch (filters.sortBy) {
    case 'price-asc':
      sorted.sort((a, b) => a.priceInr - b.priceInr);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.priceInr - a.priceInr);
      break;
    case 'rating-desc':
      sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
      break;
    case 'newest':
      sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.reviewCount - a.reviewCount);
      break;
    case 'featured':
    default:
      sorted.sort(
        (a, b) =>
          Number(b.isBestseller) - Number(a.isBestseller) ||
          b.rating - a.rating ||
          b.reviewCount - a.reviewCount,
      );
      break;
  }

  return sorted;
}

export function calculateBagSummary(
  cartItems: CartItem[],
  products: Product[],
  threshold: number = FREE_SHIPPING_THRESHOLD_INR,
  shippingFeeBase: number = STANDARD_SHIPPING_FEE_INR,
): BagSummary {
  const productMap = new Map(products.map((p) => [p.id, p]));
  let itemCount = 0;
  let subtotal = 0;

  for (const item of cartItems) {
    if (item.quantity <= 0) continue;
    const product = productMap.get(item.productId);
    if (!product) continue;
    itemCount += item.quantity;
    subtotal += product.priceInr * item.quantity;
  }

  const qualifiesForFreeShipping = subtotal >= threshold;
  const amountToFreeShipping = Math.max(0, threshold - subtotal);
  const freeShippingProgress =
    threshold <= 0 ? 100 : Math.min(100, Math.round((subtotal / threshold) * 100));
  const shippingFee = itemCount === 0 || qualifiesForFreeShipping ? 0 : shippingFeeBase;

  return {
    itemCount,
    subtotal,
    freeShippingThreshold: threshold,
    shippingFee,
    amountToFreeShipping,
    freeShippingProgress,
    qualifiesForFreeShipping,
    total: subtotal + shippingFee,
  };
}

export function validateNewsletterEmail(email: string): {valid: boolean; error?: string} {
  const trimmed = email.trim();
  if (!trimmed) {
    return {valid: false, error: 'Please enter your email address.'};
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(trimmed)) {
    return {valid: false, error: 'Please enter a valid email address (for example, name@example.com).'};
  }
  return {valid: true};
}

export function hasActiveFilters(filters: FilterState): boolean {
  return (
    filters.category !== 'featured' ||
    filters.ageGroup !== 'all' ||
    filters.priceRange !== 'all' ||
    filters.sortBy !== 'featured' ||
    filters.searchQuery.trim().length > 0 ||
    filters.wishlistOnly
  );
}

export function parseHashCategory(hash: string): ToyCategory | null {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (cleaned.startsWith('category/')) {
    const candidate = cleaned.slice('category/'.length) as ToyCategory;
    if (VALID_CATEGORIES.includes(candidate)) {
      return candidate;
    }
  }
  return null;
}

export function buildHashForCategory(category: ToyCategory): string {
  if (category === 'featured') {
    return '#catalog';
  }
  return `#/category/${category}`;
}

export interface PersistedStoreState {
  cart: CartItem[];
  wishlist: string[];
  filters: FilterState;
  giftNote: string;
  selectedSwatches: Record<string, string>;
}

export function sanitizePersistedState(
  raw: unknown,
  products: Product[],
): PersistedStoreState {
  const validProductMap = new Map(products.map((p) => [p.id, p]));
  const fallback: PersistedStoreState = {
    cart: [],
    wishlist: [],
    filters: {...DEFAULT_FILTERS},
    giftNote: '',
    selectedSwatches: {},
  };

  if (!raw || typeof raw !== 'object') {
    return fallback;
  }

  const obj = raw as Record<string, unknown>;

  if (Array.isArray(obj.cart)) {
    fallback.cart = obj.cart
      .filter((entry): entry is CartItem => {
        if (!entry || typeof entry !== 'object') return false;
        const e = entry as Record<string, unknown>;
        if (typeof e.productId !== 'string' || typeof e.swatchId !== 'string') return false;
        if (typeof e.quantity !== 'number' || !Number.isFinite(e.quantity) || e.quantity < 1) {
          return false;
        }
        const product = validProductMap.get(e.productId);
        if (!product) return false;
        return product.swatches.some((s) => s.id === e.swatchId);
      })
      .map((entry) => ({
        productId: entry.productId,
        swatchId: entry.swatchId,
        quantity: Math.min(20, Math.floor(entry.quantity)),
      }));
  }

  if (Array.isArray(obj.wishlist)) {
    const seen = new Set<string>();
    fallback.wishlist = obj.wishlist.filter((id): id is string => {
      if (typeof id !== 'string' || !validProductMap.has(id) || seen.has(id)) {
        return false;
      }
      seen.add(id);
      return true;
    });
  }

  if (obj.filters && typeof obj.filters === 'object') {
    const f = obj.filters as Record<string, unknown>;
    fallback.filters = {
      category:
        typeof f.category === 'string' && VALID_CATEGORIES.includes(f.category as ToyCategory)
          ? (f.category as ToyCategory)
          : 'featured',
      ageGroup:
        typeof f.ageGroup === 'string' &&
        ['all', '0-2', '3-5', '6-9', '10+'].includes(f.ageGroup)
          ? (f.ageGroup as FilterState['ageGroup'])
          : 'all',
      priceRange:
        typeof f.priceRange === 'string' &&
        ['all', 'under-1500', '1500-3000', 'over-3000'].includes(f.priceRange)
          ? (f.priceRange as FilterState['priceRange'])
          : 'all',
      sortBy:
        typeof f.sortBy === 'string' &&
        ['featured', 'price-asc', 'price-desc', 'rating-desc', 'newest'].includes(f.sortBy)
          ? (f.sortBy as FilterState['sortBy'])
          : 'featured',
      searchQuery: typeof f.searchQuery === 'string' ? f.searchQuery.slice(0, 120) : '',
      wishlistOnly: Boolean(f.wishlistOnly),
    };
  }

  if (typeof obj.giftNote === 'string') {
    fallback.giftNote = obj.giftNote.slice(0, 280);
  }

  if (obj.selectedSwatches && typeof obj.selectedSwatches === 'object') {
    const swatches = obj.selectedSwatches as Record<string, unknown>;
    for (const [productId, swatchId] of Object.entries(swatches)) {
      const product = validProductMap.get(productId);
      if (product && typeof swatchId === 'string' && product.swatches.some((s) => s.id === swatchId)) {
        fallback.selectedSwatches[productId] = swatchId;
      }
    }
  }

  return fallback;
}

export function loadPersistedState(products: Product[]): PersistedStoreState {
  if (typeof window === 'undefined') {
    return sanitizePersistedState(null, products);
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return sanitizePersistedState(null, products);
    return sanitizePersistedState(JSON.parse(raw), products);
  } catch {
    return sanitizePersistedState(null, products);
  }
}

export function savePersistedState(state: PersistedStoreState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-browsing write errors
  }
}
