import {useEffect, useState} from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Gift,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import type {BagSummary, CartItem, Product} from '../types';
import {formatINR} from '../utils/catalog';
import {ToyArtwork} from './ToyArtwork';

interface BagDrawerProps {
  isOpen: boolean;
  cartItems: CartItem[];
  products: Product[];
  summary: BagSummary;
  giftNote: string;
  onClose: () => void;
  onUpdateQuantity: (productId: string, swatchId: string, delta: number) => void;
  onRemoveItem: (productId: string, swatchId: string) => void;
  onGiftNoteChange: (note: string) => void;
  onClearBag: () => void;
}

export function BagDrawer({
  isOpen,
  cartItems,
  products,
  summary,
  giftNote,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onGiftNoteChange,
  onClearBag,
}: BagDrawerProps) {
  const [step, setStep] = useState<'bag' | 'demo-checkout'>('bag');

  useEffect(() => {
    if (!isOpen) {
      setStep('bag');
      return;
    }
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const productMap = new Map(products.map((p) => [p.id, p]));
  const detailedItems = cartItems
    .map((item) => {
      const product = productMap.get(item.productId);
      if (!product) return null;
      const swatch =
        product.swatches.find((s) => s.id === item.swatchId) || product.swatches[0];
      return {item, product, swatch};
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bag-drawer-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close shopping bag"
        onClick={onClose}
        className="animate-fade-in fixed inset-0 bg-[#1F1E1C]/45 backdrop-blur-[2px]"
      />

      {/* Drawer Panel */}
      <div className="animate-slide-right relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#E3DCD0] bg-[#FAF7F2] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#E3DCD0] px-6 py-4">
          <div className="flex items-center gap-2.5">
            {step === 'demo-checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to shopping bag"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#1F1E1C] hover:bg-[#F2EDE4] transition-colors"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <h2
              id="bag-drawer-title"
              className="font-display text-2xl font-normal text-[#1F1E1C]"
            >
              {step === 'bag' ? 'Shopping Bag' : 'Demo Checkout Summary'}
            </h2>
            {step === 'bag' && (
              <span className="tabular-nums text-xs text-[#6B655C]">
                ({summary.itemCount})
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#1F1E1C] hover:bg-[#F2EDE4] transition-colors"
          >
            <X className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
        </div>

        {step === 'bag' ? (
          <>
            {/* Free-Shipping Progress Bar */}
            <div className="border-b border-[#E3DCD0] bg-[#F2EDE4]/70 px-6 py-3.5">
              <div className="flex items-center gap-2 text-xs text-[#1F1E1C]">
                <Truck className="h-4 w-4 shrink-0 text-[#7B602B]" aria-hidden="true" />
                {summary.itemCount === 0 ? (
                  <span>
                    Free insured shipping across India on orders of{' '}
                    <span className="tabular-nums font-medium">
                      {formatINR(summary.freeShippingThreshold)}
                    </span>
                    +
                  </span>
                ) : summary.qualifiesForFreeShipping ? (
                  <span className="font-medium text-[#586B56]">
                    Free insured shipping unlocked!
                  </span>
                ) : (
                  <span>
                    Add{' '}
                    <span className="tabular-nums font-semibold">
                      {formatINR(summary.amountToFreeShipping)}
                    </span>{' '}
                    more for free shipping across India.
                  </span>
                )}
              </div>
              <div
                className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#DDD5C7]"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={summary.freeShippingProgress}
                aria-label="Free shipping progress"
              >
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${summary.freeShippingProgress}%`,
                    backgroundColor: summary.qualifiesForFreeShipping ? '#586B56' : '#B85A3A',
                  }}
                />
              </div>
            </div>

            {/* Scrollable Items & Gift Note */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {detailedItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F2EDE4] text-[#6B655C]">
                    <ShoppingBag className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="mt-4 font-display text-xl text-[#1F1E1C]">
                    Your bag is empty
                  </p>
                  <p className="mt-1 max-w-xs text-sm text-[#544F47]">
                    Explore our heirloom wooden toys, STEM puzzles, and soft sensory gifts.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 inline-flex h-10 items-center justify-center rounded-full bg-[#1F1E1C] px-6 text-sm font-medium text-[#FAF7F2] hover:bg-[#9B472B] transition-colors"
                  >
                    Browse Collection
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  <ul className="divide-y divide-[#E3DCD0]">
                    {detailedItems.map(({item, product, swatch}) => (
                      <li
                        key={`${product.id}-${swatch.id}`}
                        className="flex gap-4 py-4 first:pt-0"
                      >
                        <div className="h-20 w-24 shrink-0 overflow-hidden rounded-[10px] bg-[#F2EDE4]">
                          <ToyArtwork
                            artworkId={product.artworkId}
                            palette={swatch.palette}
                            title={`${product.name} (${swatch.name})`}
                          />
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h3 className="truncate font-display text-base font-normal text-[#1F1E1C]">
                                {product.name}
                              </h3>
                              <p className="text-xs text-[#6B655C]">{swatch.name}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(product.id, swatch.id)}
                              aria-label={`Remove ${product.name} (${swatch.name})`}
                              className="rounded-full p-1 text-[#6B655C] hover:bg-[#F2EDE4] hover:text-[#9B472B] transition-colors"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>

                          <div className="mt-auto flex items-center justify-between pt-3">
                            <div className="inline-flex h-8 items-center rounded-full border border-[#D7CFC0] bg-[#FFFFFF]">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(product.id, swatch.id, -1)}
                                aria-label={`Decrease quantity of ${product.name}`}
                                className="inline-flex h-full w-8 items-center justify-center rounded-l-full text-[#1F1E1C] hover:bg-[#F2EDE4] transition-colors"
                              >
                                <Minus className="h-3 w-3" aria-hidden="true" />
                              </button>
                              <span
                                className="w-7 text-center tabular-nums text-xs font-medium text-[#1F1E1C]"
                                data-testid={`bag-qty-${product.id}`}
                              >
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(product.id, swatch.id, 1)}
                                aria-label={`Increase quantity of ${product.name}`}
                                className="inline-flex h-full w-8 items-center justify-center rounded-r-full text-[#1F1E1C] hover:bg-[#F2EDE4] transition-colors"
                              >
                                <Plus className="h-3 w-3" aria-hidden="true" />
                              </button>
                            </div>
                            <span className="tabular-nums text-sm font-semibold text-[#1F1E1C]">
                              {formatINR(product.priceInr * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Gift Note Input */}
                  <div className="rounded-[14px] border border-[#E3DCD0] bg-[#FFFFFF] p-4">
                    <label
                      htmlFor="aura-gift-note"
                      className="flex items-center gap-2 text-xs font-medium text-[#1F1E1C]"
                    >
                      <Gift className="h-4 w-4 text-[#9B472B]" aria-hidden="true" />
                      <span>Complimentary gift note (optional)</span>
                    </label>
                    <textarea
                      id="aura-gift-note"
                      rows={3}
                      maxLength={280}
                      value={giftNote}
                      onChange={(e) => onGiftNoteChange(e.target.value)}
                      placeholder="Write a warm message for our recycled cotton gift card..."
                      className="mt-2.5 w-full resize-none rounded-[10px] border border-[#DDD5C7] bg-[#FAF7F2] px-3 py-2 text-sm text-[#1F1E1C] placeholder:text-[#7A7368] focus:border-[#B85A3A] focus:outline-none"
                    />
                    <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#6B655C]">
                      <span>Price-free packing slip included automatically.</span>
                      <span className="tabular-nums">{giftNote.length}/280</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Totals & Demo Checkout CTA */}
            {detailedItems.length > 0 && (
              <div className="border-t border-[#E3DCD0] bg-[#FFFFFF] px-6 py-5">
                <dl className="space-y-2 text-sm">
                  <div className="flex items-center justify-between text-[#544F47]">
                    <dt>Subtotal</dt>
                    <dd className="tabular-nums font-medium text-[#1F1E1C]" data-testid="bag-subtotal">
                      {formatINR(summary.subtotal)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between text-[#544F47]">
                    <dt>Shipping (India)</dt>
                    <dd className="tabular-nums font-medium text-[#1F1E1C]">
                      {summary.shippingFee === 0 ? 'Free' : formatINR(summary.shippingFee)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#EAE3D7] pt-2.5 text-base font-semibold text-[#1F1E1C]">
                    <dt>Estimated Total</dt>
                    <dd className="tabular-nums">{formatINR(summary.total)}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => setStep('demo-checkout')}
                  className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-full bg-[#1F1E1C] px-6 text-sm font-medium text-[#FAF7F2] hover:bg-[#9B472B] transition-colors"
                >
                  Preview Demo Checkout Summary
                </button>
                <p className="mt-2.5 text-center text-[11px] text-[#6B655C]">
                  Static storefront demo · No real payment or backend order is created.
                </p>
              </div>
            )}
          </>
        ) : (
          /* Demo / Static Checkout Summary View */
          <div className="flex flex-1 flex-col overflow-y-auto px-6 py-6">
            <div className="rounded-[14px] border border-[#DFD2BA] bg-[#F2EDE4] p-4">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#586B56]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#1F1E1C]">
                    Demo / Static Checkout Summary
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#544F47]">
                    This GitHub Pages storefront runs entirely in your browser with no payment
                    processing, no card collection, and no backend server. Use this preview to
                    verify your gift selections and totals.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-xs font-medium text-[#6B655C]">Selected Items</p>
              <ul className="mt-2 divide-y divide-[#E3DCD0] border-y border-[#E3DCD0]">
                {detailedItems.map(({item, product, swatch}) => (
                  <li
                    key={`${product.id}-${swatch.id}`}
                    className="flex items-center justify-between gap-3 py-3 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium text-[#1F1E1C]">
                        {product.name}{' '}
                        <span className="font-normal text-[#6B655C]">× {item.quantity}</span>
                      </p>
                      <p className="text-xs text-[#6B655C]">{swatch.name}</p>
                    </div>
                    <span className="tabular-nums shrink-0 font-medium text-[#1F1E1C]">
                      {formatINR(product.priceInr * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {giftNote.trim() && (
              <div className="mt-5 rounded-[12px] border border-[#E3DCD0] bg-[#FFFFFF] p-4">
                <p className="text-xs font-medium text-[#6B655C]">Gift card message</p>
                <p className="mt-1 font-display text-sm italic text-[#1F1E1C]">
                  “{giftNote.trim()}”
                </p>
              </div>
            )}

            <dl className="mt-6 space-y-2 text-sm">
              <div className="flex items-center justify-between text-[#544F47]">
                <dt>Items subtotal</dt>
                <dd className="tabular-nums">{formatINR(summary.subtotal)}</dd>
              </div>
              <div className="flex items-center justify-between text-[#544F47]">
                <dt>Insured shipping</dt>
                <dd className="tabular-nums">
                  {summary.shippingFee === 0 ? 'Free' : formatINR(summary.shippingFee)}
                </dd>
              </div>
              <div className="flex items-center justify-between border-t border-[#E3DCD0] pt-3 text-base font-semibold text-[#1F1E1C]">
                <dt>Demo Total (No Charge)</dt>
                <dd className="tabular-nums">{formatINR(summary.total)}</dd>
              </div>
            </dl>

            <div className="mt-auto pt-8 space-y-2.5">
              <button
                type="button"
                onClick={() => setStep('bag')}
                className="inline-flex h-11 w-full items-center justify-center rounded-full bg-[#1F1E1C] px-6 text-sm font-medium text-[#FAF7F2] hover:bg-[#9B472B] transition-colors"
              >
                Return to Shopping Bag
              </button>
              <button
                type="button"
                onClick={() => {
                  onClearBag();
                  setStep('bag');
                }}
                className="inline-flex h-10 w-full items-center justify-center rounded-full border border-[#D7CFC0] px-6 text-xs font-medium text-[#544F47] hover:border-[#1F1E1C] hover:text-[#1F1E1C] transition-colors"
              >
                Reset Demo Bag
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
