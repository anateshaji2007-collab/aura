import {useState} from 'react';
import {Heart, Menu, Search, ShoppingBag, X} from 'lucide-react';
import {CATEGORY_NAV} from '../data/catalog';
import type {ToyCategory} from '../types';

interface HeaderProps {
  activeCategory: ToyCategory;
  searchQuery: string;
  wishlistCount: number;
  bagCount: number;
  onSelectCategory: (category: ToyCategory) => void;
  onSearchChange: (value: string) => void;
  onOpenWishlist: () => void;
  onOpenBag: () => void;
  onGoHome: () => void;
}

export function Header({
  activeCategory,
  searchQuery,
  wishlistCount,
  bagCount,
  onSelectCategory,
  onSearchChange,
  onOpenWishlist,
  onOpenBag,
  onGoHome,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const handleCategoryClick = (category: ToyCategory) => {
    onSelectCategory(category);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E3DCD0] bg-[#FAF7F2]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onGoHome();
            setMobileMenuOpen(false);
          }}
          className="font-display text-2xl font-medium tracking-tight text-[#1F1E1C] whitespace-nowrap shrink-0 hover:text-[#9B472B] transition-colors"
        >
          Aura
        </a>

        {/* Zone 2: Category Navigation */}
        <nav
          aria-label="Toy categories"
          className="hidden lg:flex items-center gap-6"
        >
          {CATEGORY_NAV.map((item) => {
            const isActive = activeCategory === item.id;
            return (
              <a
                key={item.id}
                href={item.id === 'featured' ? '#catalog' : `#/category/${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleCategoryClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'font-medium text-[#1F1E1C]'
                    : 'text-[#544F47] hover:text-[#1F1E1C]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#B85A3A]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Live search + Wishlist + Bag */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="relative hidden md:block">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B655C]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search toys..."
              aria-label="Search toys"
              className="h-9 w-44 rounded-full border border-[#DDD5C7] bg-[#FFFFFF] pl-9 pr-8 text-sm text-[#1F1E1C] placeholder:text-[#7A7368] focus:border-[#B85A3A] focus:outline-none lg:w-48 xl:w-56 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-[#6B655C] hover:text-[#1F1E1C]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileSearchOpen((prev) => !prev);
              setMobileMenuOpen(false);
            }}
            aria-label={mobileSearchOpen ? 'Close search' : 'Open search'}
            aria-expanded={mobileSearchOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#1F1E1C] hover:bg-[#F2EDE4] md:hidden transition-colors"
          >
            <Search className="h-4.5 w-4.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label={`Open wishlist (${wishlistCount} saved)`}
            className="relative inline-flex h-10 items-center gap-1.5 rounded-full px-2.5 text-sm text-[#1F1E1C] hover:bg-[#F2EDE4] whitespace-nowrap shrink-0 transition-colors"
          >
            <Heart className="h-4.5 w-4.5" aria-hidden="true" />
            <span className="tabular-nums text-xs font-medium" data-testid="wishlist-count">
              {wishlistCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Open shopping bag (${bagCount} items)`}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#1F1E1C] px-4 text-sm font-medium text-[#FAF7F2] hover:bg-[#9B472B] whitespace-nowrap shrink-0 transition-colors"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Bag</span>
            <span
              className="tabular-nums rounded-full bg-[#FAF7F2]/20 px-1.5 py-0.5 text-xs leading-none"
              data-testid="bag-count"
            >
              {bagCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen((prev) => !prev);
              setMobileSearchOpen(false);
            }}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#1F1E1C] hover:bg-[#F2EDE4] lg:hidden transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Expandable mobile search row */}
      {mobileSearchOpen && (
        <div className="border-t border-[#E3DCD0] bg-[#FAF7F2] px-4 py-3 md:hidden">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B655C]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search wooden toys, puzzles, gift sets..."
              aria-label="Search toys"
              className="h-10 w-full rounded-full border border-[#DDD5C7] bg-[#FFFFFF] pl-9 pr-9 text-sm text-[#1F1E1C] placeholder:text-[#7A7368] focus:border-[#B85A3A] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B655C] hover:text-[#1F1E1C]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Mobile category drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile toy categories"
          className="border-t border-[#E3DCD0] bg-[#FAF7F2] px-4 py-3 lg:hidden"
        >
          <ul className="flex flex-col divide-y divide-[#EAE3D7]">
            {CATEGORY_NAV.map((item) => {
              const isActive = activeCategory === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.id === 'featured' ? '#catalog' : `#/category/${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleCategoryClick(item.id);
                    }}
                    className={`flex min-h-11 items-center justify-between text-sm ${
                      isActive ? 'font-semibold text-[#9B472B]' : 'text-[#1F1E1C]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="text-xs text-[#9B472B]">Selected</span>}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
