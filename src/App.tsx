import {useEffect, useMemo, useRef, useState} from 'react';
import {ChevronDown, RotateCcw, SlidersHorizontal, X} from 'lucide-react';
import {AGE_GROUPS, CATEGORY_NAV, PRODUCTS} from './data/catalog';
import {BagDrawer} from './components/BagDrawer';
import {BrandSections} from './components/BrandSections';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {ProductCard} from './components/ProductCard';
import {QuickViewModal} from './components/QuickViewModal';
import {WishlistDrawer} from './components/WishlistDrawer';
import type {
  AgeGroup,
  CartItem,
  FilterState,
  PriceRange,
  Product,
  SortOption,
  ToyCategory,
} from './types';
import {
  DEFAULT_FILTERS,
  buildHashForCategory,
  calculateBagSummary,
  filterAndSortProducts,
  hasActiveFilters,
  loadPersistedState,
  parseHashCategory,
  savePersistedState,
} from './utils/catalog';

export default function App() {
  const initialRef = useRef(loadPersistedState(PRODUCTS));
  const [cart, setCart] = useState<CartItem[]>(initialRef.current.cart);
  const [wishlist, setWishlist] = useState<string[]>(initialRef.current.wishlist);
  const [filters, setFilters] = useState<FilterState>(() => {
    const hashCat =
      typeof window !== 'undefined' ? parseHashCategory(window.location.hash) : null;
    if (hashCat) {
      return {...initialRef.current.filters, category: hashCat};
    }
    return initialRef.current.filters;
  });
  const [giftNote, setGiftNote] = useState<string>(initialRef.current.giftNote);
  const [selectedSwatches, setSelectedSwatches] = useState<Record<string, string>>(
    initialRef.current.selectedSwatches,
  );

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Persist cart, wishlist, filter state, gift note, and swatch choices to localStorage
  useEffect(() => {
    savePersistedState({
      cart,
      wishlist,
      filters,
      giftNote,
      selectedSwatches,
    });
  }, [cart, wishlist, filters, giftNote, selectedSwatches]);

  // Listen for browser hash changes (hash-based routing for GitHub Pages)
  useEffect(() => {
    const handleHashChange = () => {
      const parsed = parseHashCategory(window.location.hash);
      if (parsed) {
        setFilters((prev) => ({...prev, category: parsed, wishlistOnly: false}));
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  };

  const scrollToCatalog = () => {
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handleSelectCategory = (category: ToyCategory) => {
    setFilters((prev) => ({...prev, category, wishlistOnly: false}));
    if (typeof window !== 'undefined') {
      const nextHash = buildHashForCategory(category);
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      }
    }
    scrollToCatalog();
  };

  const handleSelectAgeGroup = (ageGroup: AgeGroup) => {
    setFilters((prev) => ({...prev, ageGroup, wishlistOnly: false}));
    scrollToCatalog();
  };

  const handleSearchChange = (searchQuery: string) => {
    setFilters((prev) => ({...prev, searchQuery}));
  };

  const handleResetFilters = () => {
    setFilters({...DEFAULT_FILTERS});
    if (typeof window !== 'undefined' && window.location.hash.startsWith('#/category/')) {
      window.location.hash = '#catalog';
    }
  };

  const handleSelectSwatch = (productId: string, swatchId: string) => {
    setSelectedSwatches((prev) => ({...prev, [productId]: swatchId}));
  };

  const handleToggleWishlist = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        if (product) showToast(`Removed ${product.name} from wishlist`);
        return prev.filter((id) => id !== productId);
      }
      if (product) showToast(`Saved ${product.name} to wishlist`);
      return [...prev, productId];
    });
  };

  const handleAddToBag = (product: Product, swatchId: string, quantity: number = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === product.id && item.swatchId === swatchId,
      );
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          quantity: Math.min(20, updated[idx].quantity + quantity),
        };
        return updated;
      }
      return [...prev, {productId: product.id, swatchId, quantity}];
    });
    const swatchName =
      product.swatches.find((s) => s.id === swatchId)?.name || product.swatches[0].name;
    showToast(`Added ${product.name} (${swatchName}) to bag`);
  };

  const handleUpdateQuantity = (productId: string, swatchId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.productId === productId && item.swatchId === swatchId) {
            return {...item, quantity: item.quantity + delta};
          }
          return item;
        })
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (productId: string, swatchId: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.swatchId === swatchId)),
    );
  };

  const filteredProducts = useMemo(
    () => filterAndSortProducts(PRODUCTS, filters, wishlist),
    [filters, wishlist],
  );

  const giftSets = useMemo(
    () => PRODUCTS.filter((product) => product.category === 'gift-sets'),
    [],
  );

  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((product) => wishlist.includes(product.id)),
    [wishlist],
  );

  const bagSummary = useMemo(() => calculateBagSummary(cart, PRODUCTS), [cart]);

  const activeCategoryLabel =
    CATEGORY_NAV.find((c) => c.id === filters.category)?.label || 'Featured';

  const filtersNarrowed = hasActiveFilters(filters);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1F1E1C] flex flex-col">
      <a
        href="#catalog"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#1F1E1C] focus:px-4 focus:py-2 focus:text-sm focus:text-[#FAF7F2]"
      >
        Skip to toy catalog
      </a>

      <Header
        activeCategory={filters.category}
        searchQuery={filters.searchQuery}
        wishlistCount={wishlist.length}
        bagCount={bagSummary.itemCount}
        onSelectCategory={handleSelectCategory}
        onSearchChange={handleSearchChange}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenBag={() => setBagOpen(true)}
        onGoHome={() => {
          setFilters({...DEFAULT_FILTERS});
          if (typeof window !== 'undefined') {
            window.location.hash = '#top';
            window.scrollTo({top: 0, behavior: 'smooth'});
          }
        }}
      />

      <main className="flex-1">
        <Hero
          onShopBestsellers={() => handleSelectCategory('featured')}
          onExploreGiftSets={() => handleSelectCategory('gift-sets')}
          onSelectAgeGroup={handleSelectAgeGroup}
        />

        {/* Catalog & Filtering Section */}
        <section
          id="catalog"
          className="scroll-mt-20 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
        >
          {/* Section Title */}
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-medium text-[#7B602B]">
                Aura collection
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-normal text-[#1F1E1C] sm:text-4xl">
                {filters.wishlistOnly ? 'Saved Wishlist' : activeCategoryLabel}
              </h2>
            </div>
            <p className="tabular-nums text-sm text-[#544F47]" data-testid="catalog-count">
              Showing {filteredProducts.length} of {PRODUCTS.length} toys
            </p>
          </div>

          {/* Filter & Sort Controls */}
          <div className="mt-8 space-y-4 border-y border-[#E3DCD0] py-5">
            {/* Category filter tabs */}
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter by category">
              {CATEGORY_NAV.map((item) => {
                const isActive = filters.category === item.id && !filters.wishlistOnly;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectCategory(item.id)}
                    className={`h-9 rounded-full px-4 text-xs font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? 'bg-[#1F1E1C] text-[#FAF7F2]'
                        : 'border border-[#D7CFC0] bg-[#FFFFFF] text-[#544F47] hover:border-[#1F1E1C] hover:text-[#1F1E1C]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              {wishlist.length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    setFilters((prev) => ({...prev, wishlistOnly: !prev.wishlistOnly}))
                  }
                  aria-pressed={filters.wishlistOnly}
                  className={`h-9 rounded-full px-4 text-xs font-medium whitespace-nowrap transition-colors ${
                    filters.wishlistOnly
                      ? 'bg-[#B85A3A] text-[#FAF7F2]'
                      : 'border border-[#D7CFC0] bg-[#FFFFFF] text-[#544F47] hover:border-[#B85A3A] hover:text-[#9B472B]'
                  }`}
                >
                  Saved ({wishlist.length})
                </button>
              )}
            </div>

            {/* Secondary Selects: Age, Price, Sort, Reset */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B655C]">
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                Refine:
              </span>

              <div className="relative">
                <label className="sr-only" htmlFor="filter-age">
                  Filter by age group
                </label>
                <select
                  id="filter-age"
                  value={filters.ageGroup}
                  onChange={(e) =>
                    setFilters((prev) => ({...prev, ageGroup: e.target.value as AgeGroup}))
                  }
                  className="h-9 appearance-none rounded-full border border-[#D7CFC0] bg-[#FFFFFF] pl-3.5 pr-9 text-xs font-medium text-[#1F1E1C] focus:border-[#B85A3A] focus:outline-none cursor-pointer"
                >
                  {AGE_GROUPS.map((group) => (
                    <option key={group.id} value={group.id}>
                      {group.id === 'all' ? 'All Ages' : `Age: ${group.label}`}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6B655C]"
                  aria-hidden="true"
                />
              </div>

              <div className="relative">
                <label className="sr-only" htmlFor="filter-price">
                  Filter by price range
                </label>
                <select
                  id="filter-price"
                  value={filters.priceRange}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      priceRange: e.target.value as PriceRange,
                    }))
                  }
                  className="h-9 appearance-none rounded-full border border-[#D7CFC0] bg-[#FFFFFF] pl-3.5 pr-9 text-xs font-medium text-[#1F1E1C] focus:border-[#B85A3A] focus:outline-none cursor-pointer"
                >
                  <option value="all">All Prices (₹)</option>
                  <option value="under-1500">Under ₹1,500</option>
                  <option value="1500-3000">₹1,500 – ₹3,000</option>
                  <option value="over-3000">Over ₹3,000</option>
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6B655C]"
                  aria-hidden="true"
                />
              </div>

              <div className="sm:ml-auto flex items-center gap-2">
                <label htmlFor="sort-by" className="text-xs text-[#6B655C]">
                  Sort:
                </label>
                <div className="relative">
                  <select
                    id="sort-by"
                    value={filters.sortBy}
                    onChange={(e) =>
                      setFilters((prev) => ({...prev, sortBy: e.target.value as SortOption}))
                    }
                    className="h-9 appearance-none rounded-full border border-[#D7CFC0] bg-[#FFFFFF] pl-3.5 pr-9 text-xs font-medium text-[#1F1E1C] focus:border-[#B85A3A] focus:outline-none cursor-pointer"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating-desc">Top Rated</option>
                    <option value="newest">Newest</option>
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6B655C]"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {filtersNarrowed && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex h-9 items-center gap-1.5 text-xs font-medium text-[#9B472B] hover:text-[#1F1E1C] whitespace-nowrap transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset filters</span>
                </button>
              )}
            </div>

            {/* Active search query notice */}
            {filters.searchQuery.trim() && (
              <div className="flex items-center gap-2 text-xs text-[#544F47]">
                <span>
                  Search results for{' '}
                  <strong className="text-[#1F1E1C]">“{filters.searchQuery.trim()}”</strong>
                </span>
                <button
                  type="button"
                  onClick={() => handleSearchChange('')}
                  className="inline-flex items-center gap-1 text-[#9B472B] hover:underline"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                  Clear
                </button>
              </div>
            )}
          </div>

          {/* Product Grid or Empty State */}
          {filteredProducts.length === 0 ? (
            <div className="mt-12 rounded-[20px] border border-[#E3DCD0] bg-[#FFFFFF] px-6 py-16 text-center">
              <p className="font-display text-2xl text-[#1F1E1C]">
                No toys match these filters
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#544F47]">
                Try widening your age stage, price range, or search keywords to explore the
                rest of the Aura collection.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-6 inline-flex h-10 items-center gap-2 rounded-full bg-[#1F1E1C] px-6 text-sm font-medium text-[#FAF7F2] hover:bg-[#9B472B] transition-colors"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Show all toys</span>
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  selectedSwatchId={selectedSwatches[product.id] || product.swatches[0].id}
                  isWishlisted={wishlist.includes(product.id)}
                  onSelectSwatch={handleSelectSwatch}
                  onToggleWishlist={handleToggleWishlist}
                  onQuickView={setQuickViewProduct}
                  onAddToBag={(p, swatchId) => handleAddToBag(p, swatchId, 1)}
                />
              ))}
            </div>
          )}
        </section>

        <BrandSections
          giftSets={giftSets}
          onAddToBag={(p, swatchId) => handleAddToBag(p, swatchId, 1)}
          onQuickView={setQuickViewProduct}
        />
      </main>

      <Footer onSelectCategory={handleSelectCategory} />

      <QuickViewModal
        product={quickViewProduct}
        selectedSwatchId={
          quickViewProduct
            ? selectedSwatches[quickViewProduct.id] || quickViewProduct.swatches[0].id
            : ''
        }
        isWishlisted={
          quickViewProduct ? wishlist.includes(quickViewProduct.id) : false
        }
        onClose={() => setQuickViewProduct(null)}
        onSelectSwatch={handleSelectSwatch}
        onToggleWishlist={handleToggleWishlist}
        onAddToBag={handleAddToBag}
      />

      <BagDrawer
        isOpen={bagOpen}
        cartItems={cart}
        products={PRODUCTS}
        summary={bagSummary}
        giftNote={giftNote}
        onClose={() => setBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onGiftNoteChange={setGiftNote}
        onClearBag={() => setCart([])}
      />

      <WishlistDrawer
        isOpen={wishlistOpen}
        products={wishlistProducts}
        selectedSwatches={selectedSwatches}
        onClose={() => setWishlistOpen(false)}
        onRemove={handleToggleWishlist}
        onMoveToBag={(product, swatchId) => handleAddToBag(product, swatchId, 1)}
        onFilterToWishlist={() => {
          setFilters((prev) => ({...prev, category: 'featured', wishlistOnly: true}));
          scrollToCatalog();
        }}
      />

      {/* Live status toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="animate-scale-in fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#1F1E1C] px-5 py-2.5 text-xs font-medium text-[#FAF7F2] shadow-lg whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
