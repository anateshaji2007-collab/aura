import {ArrowRight} from 'lucide-react';
import {AGE_GROUPS} from '../data/catalog';
import type {AgeGroup} from '../types';
import {HeroArtwork} from './HeroArtwork';

interface HeroProps {
  onShopBestsellers: () => void;
  onExploreGiftSets: () => void;
  onSelectAgeGroup: (age: Exclude<AgeGroup, 'all'>) => void;
}

export function Hero({
  onShopBestsellers,
  onExploreGiftSets,
  onSelectAgeGroup,
}: HeroProps) {
  const ageBadges = AGE_GROUPS.filter(
    (g): g is {id: Exclude<AgeGroup, 'all'>; label: string; description: string} =>
      g.id !== 'all',
  );

  return (
    <section
      id="top"
      className="border-b border-[#E3DCD0] bg-[#FAF7F2]"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Copy Column */}
          <div className="lg:col-span-6">
            <p className="mb-4 text-xs font-medium tracking-wide text-[#7B602B]">
              Crafted for calm, imaginative play · Free shipping over ₹3,500
            </p>
            <h1 className="font-display text-balance text-[clamp(2.35rem,4.4vw,4rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#1F1E1C]">
              Tactile toys made to be held, stacked, and passed down.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#544F47] sm:text-lg">
              Heirloom wooden blocks, screen-free STEM puzzles, and organic linen companions
              finished exclusively in saliva-safe plant oils—thoughtfully proportioned for
              curious hands and peaceful homes.
            </p>

            {/* Primary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onShopBestsellers}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#1F1E1C] px-7 text-sm font-medium text-[#FAF7F2] hover:bg-[#9B472B] whitespace-nowrap shrink-0 transition-colors"
              >
                <span>Shop Bestsellers</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onExploreGiftSets}
                className="inline-flex items-center border-b border-[#1F1E1C]/40 py-1.5 text-sm font-medium text-[#1F1E1C] hover:border-[#9B472B] hover:text-[#9B472B] whitespace-nowrap shrink-0 transition-colors"
              >
                Explore Gift Sets
              </button>
            </div>

            {/* Interactive Age-Range Selection */}
            <div className="mt-10 border-t border-[#E3DCD0] pt-6">
              <p className="mb-3 text-xs font-medium text-[#6B655C]">
                Shop by age stage
              </p>
              <div className="flex flex-wrap gap-2">
                {ageBadges.map((group) => (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => onSelectAgeGroup(group.id)}
                    className="inline-flex items-center rounded-full border border-[#D7CFC0] bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#1F1E1C] hover:border-[#B85A3A] hover:text-[#9B472B] whitespace-nowrap shrink-0 transition-colors"
                  >
                    {group.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Artwork Column */}
          <div className="lg:col-span-6">
            <HeroArtwork />
          </div>
        </div>
      </div>
    </section>
  );
}
