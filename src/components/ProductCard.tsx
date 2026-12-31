import {Heart, ShoppingBag, Star} from 'lucide-react';
import type {Product} from '../types';
import {formatINR} from '../utils/catalog';
import {ToyArtwork} from './ToyArtwork';

interface ProductCardProps {
  product: Product;
  selectedSwatchId: string;
  isWishlisted: boolean;
  onSelectSwatch: (productId: string, swatchId: string) => void;
  onToggleWishlist: (productId: string) => void;
  onQuickView: (product: Product) => void;
  onAddToBag: (product: Product, swatchId: string) => void;
}

export function ProductCard({
  product,
  selectedSwatchId,
  isWishlisted,
  onSelectSwatch,
  onToggleWishlist,
  onQuickView,
  onAddToBag,
}: ProductCardProps) {
  const activeSwatch =
    product.swatches.find((s) => s.id === selectedSwatchId) || product.swatches[0];

  return (
    <article
      className="group flex h-full flex-col rounded-[16px] border border-[#E3DCD0] bg-[#FFFFFF] overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#CEC4B3]"
      data-testid={`product-card-${product.id}`}
    >
      {/* 4:3 Toy Artwork Frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2EDE4]">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={`Quick view ${product.name}`}
          className="block h-full w-full text-left focus-visible:outline-offset-[-4px]"
        >
          <ToyArtwork
            artworkId={product.artworkId}
            palette={activeSwatch.palette}
            title={`${product.name} in ${activeSwatch.name}`}
            className="transition-transform duration-300 group-hover:scale-[1.025]"
          />
        </button>

        {/* Quiet single text note when applicable */}
        {product.tag && (
          <span className="pointer-events-none absolute left-3.5 top-3.5 text-[11px] font-medium tracking-wide text-[#1F1E1C] bg-[#FAF7F2]/90 px-2.5 py-1 rounded-sm">
            {product.tag}
          </span>
        )}

        {/* Wishlist toggle */}
        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          aria-pressed={isWishlisted}
          className={`absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
            isWishlisted
              ? 'border-[#B85A3A] bg-[#B85A3A] text-[#FAF7F2]'
              : 'border-[#E3DCD0] bg-[#FAF7F2]/90 text-[#1F1E1C] hover:border-[#B85A3A] hover:text-[#9B472B]'
          }`}
        >
          <Heart
            className="h-4 w-4"
            fill={isWishlisted ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Product Metadata Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-[#6B655C]">
          <span>
            {product.categoryLabel} · {product.ageLabel}
          </span>
          <span className="inline-flex items-center gap-1 tabular-nums text-[#544F47]">
            <Star className="h-3.5 w-3.5 fill-[#9A7B3E] text-[#9A7B3E]" aria-hidden="true" />
            <span>{product.rating.toFixed(1)}</span>
          </span>
        </div>

        <h3 className="mt-2 font-display text-xl font-normal leading-snug text-[#1F1E1C]">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="text-left hover:text-[#9B472B] transition-colors"
          >
            {product.name}
          </button>
        </h3>

        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#544F47]">
          {product.subtitle}
        </p>

        {/* Price Row */}
        <div className="mt-3 flex items-baseline gap-2">
          <span className="tabular-nums text-base font-semibold text-[#1F1E1C]">
            {formatINR(product.priceInr)}
          </span>
          {product.compareAtInr && (
            <span className="tabular-nums text-xs text-[#6B655C] line-through">
              {formatINR(product.compareAtInr)}
            </span>
          )}
        </div>

        {/* Material & safety line */}
        <p className="mt-2.5 text-xs text-[#6B655C]">
          {product.materialNote} · {product.safetyNote}
        </p>

        {/* Swatches */}
        <div className="mt-4 flex items-center gap-2">
          <div className="flex items-center gap-1.5" role="group" aria-label={`Editions for ${product.name}`}>
            {product.swatches.map((swatch) => {
              const isSelected = swatch.id === activeSwatch.id;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  onClick={() => onSelectSwatch(product.id, swatch.id)}
                  aria-label={`${swatch.name} edition for ${product.name}`}
                  aria-pressed={isSelected}
                  title={swatch.name}
                  className={`flex h-6 w-6 items-center justify-center rounded-full border transition-all ${
                    isSelected
                      ? 'border-[#1F1E1C] scale-105'
                      : 'border-transparent hover:border-[#9E9587]'
                  }`}
                >
                  <span
                    className="h-4 w-4 rounded-full border border-black/10"
                    style={{backgroundColor: swatch.hex}}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
          <span className="truncate text-xs text-[#544F47]" data-testid={`swatch-label-${product.id}`}>
            {activeSwatch.name}
          </span>
        </div>

        {/* Card Footer Actions */}
        <div className="mt-auto pt-5 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onAddToBag(product, activeSwatch.id)}
            className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-[#1F1E1C] px-4 text-xs font-medium text-[#FAF7F2] hover:bg-[#9B472B] whitespace-nowrap transition-colors"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add to Bag</span>
          </button>
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="inline-flex h-10 items-center justify-center rounded-full border border-[#D7CFC0] px-4 text-xs font-medium text-[#1F1E1C] hover:border-[#1F1E1C] whitespace-nowrap shrink-0 transition-colors"
          >
            Quick View
          </button>
        </div>
      </div>
    </article>
  );
}
