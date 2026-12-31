import test from 'node:test';
import assert from 'node:assert/strict';
import {PRODUCTS} from '../data/catalog';
import {
  DEFAULT_FILTERS,
  buildHashForCategory,
  calculateBagSummary,
  filterAndSortProducts,
  formatINR,
  hasActiveFilters,
  parseHashCategory,
  sanitizePersistedState,
  validateNewsletterEmail,
} from './catalog';

test('formatINR formats Indian currency grouping cleanly without decimals', () => {
  assert.equal(formatINR(0), '₹0');
  assert.equal(formatINR(1190), '₹1,190');
  assert.equal(formatINR(4290), '₹4,290');
  assert.equal(formatINR(125000), '₹1,25,000');
});

test('filterAndSortProducts filters by category, age group, price range, and search', () => {
  const wooden = filterAndSortProducts(
    PRODUCTS,
    {...DEFAULT_FILTERS, category: 'wooden-tactile'},
    [],
  );
  assert.ok(wooden.length > 0);
  assert.ok(wooden.every((p) => p.category === 'wooden-tactile'));

  const ages3to5 = filterAndSortProducts(
    PRODUCTS,
    {...DEFAULT_FILTERS, ageGroup: '3-5'},
    [],
  );
  assert.ok(ages3to5.length > 0);
  assert.ok(ages3to5.every((p) => p.ageGroup === '3-5'));

  const under1500 = filterAndSortProducts(
    PRODUCTS,
    {...DEFAULT_FILTERS, priceRange: 'under-1500'},
    [],
  );
  assert.ok(under1500.length > 0);
  assert.ok(under1500.every((p) => p.priceInr < 1500));

  const searched = filterAndSortProducts(
    PRODUCTS,
    {...DEFAULT_FILTERS, searchQuery: 'beechwood'},
    [],
  );
  assert.ok(searched.length > 0);
  assert.ok(searched.some((p) => p.id === 'solis-rainbow-arch'));
});

test('filterAndSortProducts filters by wishlistOnly and sorts by price', () => {
  const saved = filterAndSortProducts(
    PRODUCTS,
    {...DEFAULT_FILTERS, wishlistOnly: true},
    ['milo-linen-bunny', 'solis-rainbow-arch'],
  );
  assert.equal(saved.length, 2);

  const asc = filterAndSortProducts(PRODUCTS, {...DEFAULT_FILTERS, sortBy: 'price-asc'}, []);
  assert.ok(asc[0].priceInr <= asc[1].priceInr);
  assert.ok(asc[asc.length - 2].priceInr <= asc[asc.length - 1].priceInr);

  const desc = filterAndSortProducts(PRODUCTS, {...DEFAULT_FILTERS, sortBy: 'price-desc'}, []);
  assert.ok(desc[0].priceInr >= desc[1].priceInr);
});

test('calculateBagSummary computes subtotal, shipping threshold, and free-shipping unlock', () => {
  const empty = calculateBagSummary([], PRODUCTS, 3500, 149);
  assert.equal(empty.itemCount, 0);
  assert.equal(empty.subtotal, 0);
  assert.equal(empty.shippingFee, 0);
  assert.equal(empty.amountToFreeShipping, 3500);
  assert.equal(empty.freeShippingProgress, 0);
  assert.equal(empty.qualifiesForFreeShipping, false);
  assert.equal(empty.total, 0);

  const partial = calculateBagSummary(
    [{productId: 'solis-rainbow-arch', swatchId: 'earth', quantity: 1}],
    PRODUCTS,
    3500,
    149,
  );
  assert.equal(partial.itemCount, 1);
  assert.equal(partial.subtotal, 2490);
  assert.equal(partial.shippingFee, 149);
  assert.equal(partial.amountToFreeShipping, 1010);
  assert.equal(partial.freeShippingProgress, 71);
  assert.equal(partial.qualifiesForFreeShipping, false);
  assert.equal(partial.total, 2639);

  const unlocked = calculateBagSummary(
    [{productId: 'solis-rainbow-arch', swatchId: 'earth', quantity: 2}],
    PRODUCTS,
    3500,
    149,
  );
  assert.equal(unlocked.itemCount, 2);
  assert.equal(unlocked.subtotal, 4980);
  assert.equal(unlocked.shippingFee, 0);
  assert.equal(unlocked.amountToFreeShipping, 0);
  assert.equal(unlocked.freeShippingProgress, 100);
  assert.equal(unlocked.qualifiesForFreeShipping, true);
  assert.equal(unlocked.total, 4980);
});

test('validateNewsletterEmail rejects empty and invalid emails and accepts valid ones', () => {
  assert.equal(validateNewsletterEmail('').valid, false);
  assert.equal(validateNewsletterEmail('   ').valid, false);
  assert.equal(validateNewsletterEmail('not-an-email').valid, false);
  assert.equal(validateNewsletterEmail('parent@domain').valid, false);
  assert.equal(validateNewsletterEmail('parent@example.com').valid, true);
});

test('parseHashCategory and buildHashForCategory round-trip safely for GitHub Pages', () => {
  assert.equal(buildHashForCategory('featured'), '#catalog');
  assert.equal(buildHashForCategory('wooden-tactile'), '#/category/wooden-tactile');
  assert.equal(parseHashCategory('#/category/stem-puzzles'), 'stem-puzzles');
  assert.equal(parseHashCategory('#/category/gift-sets'), 'gift-sets');
  assert.equal(parseHashCategory('#/category/unknown'), null);
  assert.equal(parseHashCategory('#safety'), null);
});

test('hasActiveFilters detects any narrowed filter state', () => {
  assert.equal(hasActiveFilters(DEFAULT_FILTERS), false);
  assert.equal(hasActiveFilters({...DEFAULT_FILTERS, ageGroup: '0-2'}), true);
  assert.equal(hasActiveFilters({...DEFAULT_FILTERS, searchQuery: 'train'}), true);
});

test('sanitizePersistedState strips invalid items and preserves valid entries', () => {
  const sanitized = sanitizePersistedState(
    {
      cart: [
        {productId: 'solis-rainbow-arch', swatchId: 'earth', quantity: 2},
        {productId: 'nonexistent', swatchId: 'earth', quantity: 1},
        {productId: 'solis-rainbow-arch', swatchId: 'bad-swatch', quantity: 1},
      ],
      wishlist: ['milo-linen-bunny', 'milo-linen-bunny', 'fake-id'],
      filters: {category: 'stem-puzzles', ageGroup: 'invalid', searchQuery: 'marble'},
      giftNote: 'Happy birthday!',
    },
    PRODUCTS,
  );
  assert.equal(sanitized.cart.length, 1);
  assert.equal(sanitized.cart[0].quantity, 2);
  assert.deepEqual(sanitized.wishlist, ['milo-linen-bunny']);
  assert.equal(sanitized.filters.category, 'stem-puzzles');
  assert.equal(sanitized.filters.ageGroup, 'all');
  assert.equal(sanitized.filters.searchQuery, 'marble');
  assert.equal(sanitized.giftNote, 'Happy birthday!');
});
