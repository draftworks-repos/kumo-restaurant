import test from 'node:test';
import assert from 'node:assert/strict';
import { ASSETS, isAssetMissing, type AssetKey } from '../data/assets';
import { MENU_ITEMS } from '../data/menu';
import {
  DEFAULT_MENU_FILTERS,
  countActiveFilters,
  filterAndSortMenu,
  formatRupees,
} from './menuFilter';
import {
  buildChatUrl,
  buildContactUrl,
  buildDishOrderUrl,
  buildExperienceBookingUrl,
  buildReservationUrl,
} from './chat';
import {
  validateContactForm,
  validateQuickReservation,
  validateReservationForm,
} from './validation';

test('every dish and drink asset key is used in MENU_ITEMS', () => {
  const dishDrinkKeys: AssetKey[] = (Object.keys(ASSETS) as AssetKey[]).filter(
    (k) =>
      k.startsWith('nigiri_') ||
      k.startsWith('roll_') ||
      k.startsWith('sashimi_') ||
      k.startsWith('hot_') ||
      k.startsWith('drink_') ||
      k.startsWith('start_')
  );
  const used = new Set(MENU_ITEMS.map((item) => item.assetKey));
  for (const key of dishDrinkKeys) {
    assert.equal(used.has(key), true, `Expected asset "${key}" to be used in MENU_ITEMS`);
  }
});

test('missing assets are accurately detected', () => {
  assert.equal(isAssetMissing('roll_volcano'), true);
  assert.equal(isAssetMissing('drink_yuzu'), true);
  assert.equal(isAssetMissing('drink_sake_flight'), true);
  assert.equal(isAssetMissing('hero_main'), false);
});

test('menu filter combines search, multi-select categories, dietary, spice, price, and sort', () => {
  assert.equal(countActiveFilters(DEFAULT_MENU_FILTERS), 0);

  const combined = {
    ...DEFAULT_MENU_FILTERS,
    categories: ['Signature Rolls', 'Hot Kitchen'] as typeof DEFAULT_MENU_FILTERS.categories,
    dietary: 'seafood' as const,
    spice: 'medium' as const,
    priceRange: '700-1200' as const,
    sort: 'price-asc' as const,
  };
  assert.equal(countActiveFilters(combined), 6);

  const results = filterAndSortMenu(MENU_ITEMS, combined);
  assert.ok(results.length >= 2);
  for (const item of results) {
    assert.ok(['Signature Rolls', 'Hot Kitchen'].includes(item.category));
    assert.equal(item.dietary, 'seafood');
    assert.equal(item.spice, 'medium');
    assert.ok(item.price >= 700 && item.price <= 1200);
  }
  assert.ok(results[0].price <= results[1].price);

  const searchRes = filterAndSortMenu(MENU_ITEMS, {
    ...DEFAULT_MENU_FILTERS,
    search: 'yuzu',
  });
  assert.ok(searchRes.some((item) => item.id === 'drink-yuzu'));
});

test('formatRupees formats INR currency cleanly', () => {
  assert.equal(formatRupees(4500), '₹4,500');
  assert.equal(formatRupees(14000), '₹14,000');
});

test('chat URL builders encode dish, experience, reservation, and contact payloads to wa.me', () => {
  const dishUrl = buildDishOrderUrl('Indigo Dragon Roll', 1120);
  assert.ok(dishUrl.startsWith('https://wa.me/'));
  assert.ok(decodeURIComponent(dishUrl).includes('Indigo Dragon Roll'));
  assert.ok(decodeURIComponent(dishUrl).includes('₹1,120'));

  const expUrl = buildExperienceBookingUrl('Imperial Experience', 14000);
  assert.ok(decodeURIComponent(expUrl).includes('Imperial Experience'));

  const resUrl = buildReservationUrl({
    name: 'Nisha Kulkarni',
    phone: '+91 9876543210',
    email: 'nisha@example.com',
    date: '2026-12-30',
    time: '7:30 PM',
    guests: '2 Guests',
    experience: 'Classic Experience (₹4,500)',
    seating: 'Hinoki Counter',
  });
  const decodedRes = decodeURIComponent(resUrl);
  assert.ok(decodedRes.includes('Nisha Kulkarni'));
  assert.ok(decodedRes.includes('2026-12-30'));
  assert.ok(decodedRes.includes('Hinoki Counter'));

  const contactUrl = buildContactUrl({
    name: 'Aarav',
    email: 'aarav@example.com',
    topic: 'Private Dining & Events',
    message: 'Looking for a table for 10 guests next Friday evening.',
  });
  assert.ok(decodeURIComponent(contactUrl).includes('Private Dining & Events'));

  assert.ok(buildChatUrl('Hi', '919876543210').startsWith('https://wa.me/919876543210?text=Hi'));
});

test('validation rejects empty/invalid inputs and accepts valid details', () => {
  const quickEmpty = validateQuickReservation('', '', '');
  assert.ok(quickEmpty.date && quickEmpty.time && quickEmpty.guests);
  assert.deepEqual(validateQuickReservation('2026-12-31', '8:00 PM', '2 Guests'), {});

  const resInvalid = validateReservationForm({
    name: 'A',
    phone: '123',
    email: 'bad-email',
    date: '',
    time: '',
    guests: '',
  });
  assert.ok(resInvalid.name && resInvalid.phone && resInvalid.email && resInvalid.date);

  const resValid = validateReservationForm({
    name: 'Nisha Kulkarni',
    phone: '+91 9876543210',
    email: 'nisha@example.com',
    date: '2026-12-31',
    time: '7:15 PM',
    guests: '2 Guests',
  });
  assert.deepEqual(resValid, {});

  const contactInvalid = validateContactForm({
    name: '',
    email: 'invalid',
    phone: '12',
    topic: '',
    message: 'short',
  });
  assert.ok(
    contactInvalid.name &&
      contactInvalid.email &&
      contactInvalid.phone &&
      contactInvalid.topic &&
      contactInvalid.message
  );

  const contactValid = validateContactForm({
    name: 'Aarav Mehta',
    email: 'aarav@example.com',
    phone: '+91 9876543210',
    topic: 'General Question',
    message: 'Do you offer vegetarian omakase pairings?',
  });
  assert.deepEqual(contactValid, {});
});
