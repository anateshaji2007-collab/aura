import {useEffect} from 'react';
import {Heart, ShoppingBag, Trash2, X} from 'lucide-react';
import type {Product} from '../types';
import {formatINR} from '../utils/catalog';
import {ToyArtwork} from './ToyArtwork';

interface WishlistDrawerProps {
  isOpen: boolean;
  products: Product[];
  selectedSwatches: Record<string, string>;
  onClose: () => void;
  onRemove: (productId: string) => void;
  onMoveToBag: (product: Product, swatchId: string) => void;
  onFilterToWishlist: () => void;
}

export function WishlistDrawer({
  isOpen,
  products,
  selectedSwatches,
  onClose,
  onRemove,
  onMoveToBag,
  onFilterToWishlist,
}: WishlistDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wishlist-drawer-title"
    >
      <button
        type="button"
        aria-label="Close wishlist"
        onClick={onClose}
        className="animate-fade-in fixed inset-0 bg-[#1F1E1C]/45 backdrop-blur-[2px]"
      />
      <div className="animate-slide-right relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#E3DCD0] bg-[#FAF7F2] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E3DCD0] px-6 py-4">
          <div className="flex items-center gap-2">
            <h2
              id="wishlist-drawer-title"
              className="font-display text-2xl font-normal text-[#1F1E1C]"
            >
              Saved Wishlist
            </h2>
            <span className="tabular-nums text-xs text-[#6B655C]">
              ({products.length})
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#1F1E1C] hover:bg-[#F2EDE4] transition-colors"
          >
            <X className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {products.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F2EDE4] text-[#6B655C]">
                <Heart className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="mt-4 font-display text-xl text-[#1F1E1C]">
                No saved toys yet
              </p>
              <p className="mt-1 max-w-xs text-sm text-[#544F47]">
                Tap the heart icon on any toy to build a birthday list or keep favorites handy.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#E3DCD0]">
              {products.map((product) => {
                const swatch =
                  product.swatches.find((s) => s.id === selectedSwatches[product.id]) ||
                  product.swatches[0];
                return (
                  <li key={product.id} className="flex gap-4 py-4 first:pt-0">
                    <div className="h-20 w-24 shrink-0 overflow-hidden rounded-[10px] bg-[#F2EDE4]">
                      <ToyArtwork
                        artworkId={product.artworkId}
                        palette={swatch.palette}
                        title={product.name}
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="truncate font-display text-base font-normal text-[#1F1E1C]">
                            {product.name}
                          </h3>
                          <p className="text-xs text-[#6B655C]">
                            {swatch.name} · {product.ageLabel}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemove(product.id)}
                          aria-label={`Remove ${product.name} from wishlist`}
                          className="rounded-full p-1 text-[#6B655C] hover:bg-[#F2EDE4] hover:text-[#9B472B] transition-colors"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                      <div className="mt-auto flex items-center justify-between pt-3">
                        <span className="tabular-nums text-sm font-semibold text-[#1F1E1C]">
                          {formatINR(product.priceInr)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onMoveToBag(product, swatch.id)}
                          className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#1F1E1C] px-3.5 text-xs font-medium text-[#FAF7F2] hover:bg-[#9B472B] transition-colors"
                        >
                          <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Add to Bag</span>
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {products.length > 0 && (
          <div className="border-t border-[#E3DCD0] bg-[#FFFFFF] px-6 py-4">
            <button
              type="button"
              onClick={() => {
                onFilterToWishlist();
                onClose();
              }}
              className="inline-flex h-10 w-full items-center justify-center rounded-full border border-[#1F1E1C] px-6 text-sm font-medium text-[#1F1E1C] hover:bg-[#1F1E1C] hover:text-[#FAF7F2] transition-colors"
            >
              Show Saved Toys in Catalog
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
