import {CATEGORY_NAV} from '../data/catalog';
import type {ToyCategory} from '../types';

interface FooterProps {
  onSelectCategory: (category: ToyCategory) => void;
}

export function Footer({onSelectCategory}: FooterProps) {
  return (
    <footer className="border-t border-[#E3DCD0] bg-[#1F1E1C] text-[#FAF7F2]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-3xl font-medium tracking-tight text-[#FAF7F2]"
            >
              Aura
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#CFC8BC]">
              Modern wooden, STEM, and soft sensory toys shaped for safety-first
              imagination. Crafted in small batches with plastic-free gifting across India.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-medium tracking-wide text-[#C4B8A5]">
              Shop by Category
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E6E0D6]">
              {CATEGORY_NAV.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.id === 'featured' ? '#catalog' : `#/category/${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectCategory(item.id);
                    }}
                    className="hover:text-[#D89A82] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-medium tracking-wide text-[#C4B8A5]">
              Inside Aura
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E6E0D6]">
              <li>
                <a href="#safety" className="hover:text-[#D89A82] transition-colors">
                  Safety & Materials Standards
                </a>
              </li>
              <li>
                <a href="#bundles" className="hover:text-[#D89A82] transition-colors">
                  Curated Gift Bundles
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#D89A82] transition-colors">
                  Parent Reviews
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#D89A82] transition-colors">
                  Shipping, Care & FAQ
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#3A3733] pt-6 text-xs text-[#B5ADA1] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Aura Toy Workshop. All rights reserved.</p>
          <p>Static storefront preview · Cart & wishlist saved locally in your browser.</p>
        </div>
      </div>
    </footer>
  );
}
