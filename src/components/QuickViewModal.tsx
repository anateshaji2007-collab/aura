import {useEffect, useState} from 'react';
import {Check, Heart, Minus, Plus, ShieldCheck, ShoppingBag, Star, X} from 'lucide-react';
import type {Product} from '../types';
import {formatINR} from '../utils/catalog';
import {ToyArtwork} from './ToyArtwork';

interface QuickViewModalProps {
  product: Product | null;
  selectedSwatchId: string;
  isWishlisted: boolean;
  onClose: () => void;
  onSelectSwatch: (productId: string, swatchId: string) => void;
  onToggleWishlist: (productId: string) => void;
  onAddToBag: (product: Product, swatchId: string, quantity: number) => void;
}

export function QuickViewModal({
  product,
  selectedSwatchId,
  isWishlisted,
  onClose,
  onSelectSwatch,
  onToggleWishlist,
  onAddToBag,
}: QuickViewModalProps) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const activeSwatch =
    product.swatches.find((s) => s.id === selectedSwatchId) || product.swatches[0];

  const handleAdd = () => {
    onAddToBag(product, activeSwatch.id, quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close quick view"
        onClick={onClose}
        className="animate-fade-in fixed inset-0 bg-[#1F1E1C]/50 backdrop-blur-[2px]"
      />

      {/* Modal Panel */}
      <div className="animate-scale-in relative z-10 max-h-[90vh] w-full max-w-[960px] overflow-y-auto rounded-[20px] border border-[#E3DCD0] bg-[#FAF7F2] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product quick view"
          className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E3DCD0] bg-[#FAF7F2] text-[#1F1E1C] hover:bg-[#F2EDE4] transition-colors"
        >
          <X className="h-4.5 w-4.5" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Enlarged Artwork */}
          <div className="flex flex-col justify-between bg-[#F2EDE4] p-6 sm:p-8">
            <div className="my-auto flex items-center py-2">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[12px]">
                <ToyArtwork
                  artworkId={product.artworkId}
                  palette={activeSwatch.palette}
                  title={`${product.name} in ${activeSwatch.name}`}
                />
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[#DDD5C7] pt-4 text-xs">
              <div>
                <p className="text-[#6B655C]">Dimensions</p>
                <p className="mt-0.5 tabular-nums font-medium text-[#1F1E1C]">
                  {product.dimensions}
                </p>
              </div>
              <div>
                <p className="text-[#6B655C]">Weight</p>
                <p className="mt-0.5 tabular-nums font-medium text-[#1F1E1C]">
                  {product.weight}
                </p>
              </div>
              <div>
                <p className="text-[#6B655C]">Contents</p>
                <p className="mt-0.5 font-medium text-[#1F1E1C]">{product.pieceCount}</p>
              </div>
              <div>
                <p className="text-[#6B655C]">Finish</p>
                <p className="mt-0.5 font-medium text-[#1F1E1C]">{product.finish}</p>
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="flex flex-col p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs text-[#6B655C]">
              <span>{product.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>Recommended {product.ageLabel}</span>
            </div>

            <h2
              id="quick-view-title"
              className="mt-2 font-display text-3xl font-normal leading-tight text-[#1F1E1C]"
            >
              {product.name}
            </h2>

            <div className="mt-3 flex flex-wrap items-center gap-4">
              <div className="flex items-baseline gap-2">
                <span className="tabular-nums text-xl font-semibold text-[#1F1E1C]">
                  {formatINR(product.priceInr)}
                </span>
                {product.compareAtInr && (
                  <span className="tabular-nums text-sm text-[#6B655C] line-through">
                    {formatINR(product.compareAtInr)}
                  </span>
                )}
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#544F47] tabular-nums">
                <Star className="h-3.5 w-3.5 fill-[#9A7B3E] text-[#9A7B3E]" aria-hidden="true" />
                {product.rating.toFixed(1)} ({product.reviewCount} reviews)
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#544F47]">
              {product.description}
            </p>

            {/* Swatch Selector */}
            <div className="mt-5">
              <p className="text-xs font-medium text-[#1F1E1C]">
                Edition: <span className="font-normal text-[#544F47]">{activeSwatch.name}</span>
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                {product.swatches.map((swatch) => {
                  const isSelected = swatch.id === activeSwatch.id;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      onClick={() => onSelectSwatch(product.id, swatch.id)}
                      aria-label={`Select ${swatch.name} edition`}
                      aria-pressed={isSelected}
                      className={`inline-flex h-8 items-center gap-2 rounded-full border px-3 text-xs whitespace-nowrap shrink-0 transition-colors ${
                        isSelected
                          ? 'border-[#1F1E1C] bg-[#FFFFFF] font-medium text-[#1F1E1C]'
                          : 'border-[#DDD5C7] text-[#544F47] hover:border-[#9E9587]'
                      }`}
                    >
                      <span
                        className="h-3 w-3 shrink-0 rounded-full border border-black/10"
                        style={{backgroundColor: swatch.hex}}
                        aria-hidden="true"
                      />
                      <span>{swatch.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bundle Contents */}
            {product.bundleIncludes && (
              <div className="mt-5 border-t border-[#E3DCD0] pt-4">
                <p className="text-xs font-medium text-[#1F1E1C]">Included in this gift set</p>
                <ul className="mt-2 space-y-1.5 text-sm text-[#544F47]">
                  {product.bundleIncludes.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#586B56]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Play Benefits */}
            <div className="mt-5 border-t border-[#E3DCD0] pt-4">
              <p className="text-xs font-medium text-[#1F1E1C]">Play & developmental benefits</p>
              <ul className="mt-2 space-y-1.5 text-sm text-[#544F47]">
                {product.playBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7B3E]" aria-hidden="true" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Safety & Care note */}
            <div className="mt-4 flex items-start gap-2.5 rounded-[12px] bg-[#F2EDE4] p-3 text-xs text-[#544F47]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#586B56]" aria-hidden="true" />
              <div>
                <p className="font-medium text-[#1F1E1C]">
                  {product.materialNote} · {product.safetyNote}
                </p>
                <p className="mt-0.5">{product.careNote}</p>
              </div>
            </div>

            {/* Quantity & Add to Bag */}
            <div className="mt-6 flex items-center gap-2.5">
              <div className="inline-flex h-11 shrink-0 items-center rounded-full border border-[#D7CFC0] bg-[#FFFFFF]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="inline-flex h-full w-9 items-center justify-center rounded-l-full text-[#1F1E1C] hover:bg-[#F2EDE4] transition-colors"
                >
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <span
                  className="w-7 text-center tabular-nums text-sm font-medium text-[#1F1E1C]"
                  data-testid="quickview-qty"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="inline-flex h-full w-9 items-center justify-center rounded-r-full text-[#1F1E1C] hover:bg-[#F2EDE4] transition-colors"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="inline-flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-full bg-[#1F1E1C] px-4 text-sm font-medium text-[#FAF7F2] hover:bg-[#9B472B] whitespace-nowrap transition-colors"
              >
                <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">
                  Add to Bag · {formatINR(product.priceInr * quantity)}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={
                  isWishlisted
                    ? `Remove ${product.name} from wishlist`
                    : `Save ${product.name} to wishlist`
                }
                aria-pressed={isWishlisted}
                className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  isWishlisted
                    ? 'border-[#B85A3A] bg-[#B85A3A] text-[#FAF7F2]'
                    : 'border-[#D7CFC0] bg-[#FFFFFF] text-[#1F1E1C] hover:border-[#B85A3A]'
                }`}
              >
                <Heart
                  className="h-4.5 w-4.5"
                  fill={isWishlisted ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
