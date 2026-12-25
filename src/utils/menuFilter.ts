import type { DietaryType, MenuCategory, MenuItem, SpiceLevel } from '../data/menu';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating-desc' | 'name-asc';
export type PriceRangeOption = 'all' | 'under-700' | '700-1200' | 'over-1200';

export interface MenuFilterState {
  search: string;
  categories: MenuCategory[];
  dietary: DietaryType | 'all';
  spice: SpiceLevel | 'all';
  priceRange: PriceRangeOption;
  sort: SortOption;
}

export const DEFAULT_MENU_FILTERS: MenuFilterState = {
  search: '',
  categories: [],
  dietary: 'all',
  spice: 'all',
  priceRange: 'all',
  sort: 'featured',
};

export function countActiveFilters(state: MenuFilterState): number {
  let count = 0;
  if (state.search.trim().length > 0) count += 1;
  count += state.categories.length;
  if (state.dietary !== 'all') count += 1;
  if (state.spice !== 'all') count += 1;
  if (state.priceRange !== 'all') count += 1;
  if (state.sort !== 'featured') count += 1;
  return count;
}

export function filterAndSortMenu(items: MenuItem[], state: MenuFilterState): MenuItem[] {
  const query = state.search.trim().toLowerCase();

  const filtered = items.filter((item) => {
    if (query) {
      const hay = `${item.name} ${item.japaneseName} ${item.description} ${item.category} ${item.dietary}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }

    if (state.categories.length > 0 && !state.categories.includes(item.category)) {
      return false;
    }

    if (state.dietary !== 'all' && item.dietary !== state.dietary) {
      return false;
    }

    if (state.spice !== 'all' && item.spice !== state.spice) {
      return false;
    }

    if (state.priceRange === 'under-700' && item.price >= 700) {
      return false;
    }
    if (state.priceRange === '700-1200' && (item.price < 700 || item.price > 1200)) {
      return false;
    }
    if (state.priceRange === 'over-1200' && item.price <= 1200) {
      return false;
    }

    return true;
  });

  const sorted = [...filtered];
  switch (state.sort) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'rating-desc':
      sorted.sort((a, b) => b.rating - a.rating || a.name.localeCompare(b.name));
      break;
    case 'name-asc':
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'featured':
    default:
      break;
  }

  return sorted;
}

export function formatRupees(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
