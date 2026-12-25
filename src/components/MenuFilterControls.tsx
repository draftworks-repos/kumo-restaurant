import { Search, X } from 'lucide-react';
import { MENU_CATEGORIES, type DietaryType, type MenuCategory, type SpiceLevel } from '../data/menu';
import type { MenuFilterState, PriceRangeOption, SortOption } from '../utils/menuFilter';

interface MenuFilterControlsProps {
  filters: MenuFilterState;
  onChange: (next: MenuFilterState) => void;
  idPrefix: string;
  compact?: boolean;
}

const DIETARY_OPTIONS: { value: DietaryType | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'veg', label: 'Veg' },
  { value: 'seafood', label: 'Seafood' },
  { value: 'chicken', label: 'Chicken' },
];

const SPICE_OPTIONS: { value: SpiceLevel | 'all'; label: string }[] = [
  { value: 'all', label: 'Any spice' },
  { value: 'mild', label: 'Mild' },
  { value: 'medium', label: 'Medium' },
  { value: 'hot', label: 'Hot' },
];

const PRICE_OPTIONS: { value: PriceRangeOption; label: string }[] = [
  { value: 'all', label: 'All prices' },
  { value: 'under-700', label: 'Under ₹700' },
  { value: '700-1200', label: '₹700 – ₹1,200' },
  { value: 'over-1200', label: 'Over ₹1,200' },
];

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating-desc', label: 'Highest Rated (sample)' },
  { value: 'name-asc', label: 'Name: A – Z' },
];

export function MenuFilterControls({
  filters,
  onChange,
  idPrefix,
  compact = false,
}: MenuFilterControlsProps) {
  const toggleCategory = (category: MenuCategory) => {
    const exists = filters.categories.includes(category);
    const categories = exists
      ? filters.categories.filter((c) => c !== category)
      : [...filters.categories, category];
    onChange({ ...filters, categories });
  };

  return (
    <div className={compact ? 'space-y-6' : 'space-y-5'}>
      {/* Search */}
      <div>
        <label
          htmlFor={`${idPrefix}-search`}
          className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em] text-[#1d2b53]/75"
        >
          Search dishes
        </label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1d2b53]/50"
            aria-hidden="true"
          />
          <input
            id={`${idPrefix}-search`}
            type="search"
            value={filters.search}
            onChange={(e) => onChange({ ...filters, search: e.target.value })}
            placeholder="Salmon, dragon, miso, sake..."
            className="w-full rounded-xl border border-[#1d2b53]/18 bg-white py-2.5 pl-10 pr-9 text-sm text-[#202430] placeholder:text-[#4b5263]/65"
          />
          {filters.search && (
            <button
              type="button"
              onClick={() => onChange({ ...filters, search: '' })}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-lg text-[#4b5263] hover:bg-[#f7deda] hover:text-[#1d2b53]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Category multi-select */}
      <fieldset>
        <legend className="mb-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#1d2b53]/75">
          Category (multi-select)
        </legend>
        <div className="flex flex-wrap gap-2">
          {MENU_CATEGORIES.map((category) => {
            const active = filters.categories.includes(category);
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => toggleCategory(category)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#1d2b53] text-[#f7f8f4]'
                    : 'border border-[#1d2b53]/18 bg-white text-[#1d2b53] hover:bg-[#f7deda]/70'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Dietary, Spice, Price, Sort */}
      <div className={`grid grid-cols-1 gap-4 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-4'}`}>
        {/* Dietary */}
        <div>
          <label
            htmlFor={`${idPrefix}-dietary`}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em] text-[#1d2b53]/75"
          >
            Preference
          </label>
          <select
            id={`${idPrefix}-dietary`}
            value={filters.dietary}
            onChange={(e) =>
              onChange({ ...filters, dietary: e.target.value as DietaryType | 'all' })
            }
            className="w-full rounded-xl border border-[#1d2b53]/18 bg-white px-3.5 py-2.5 text-sm text-[#202430]"
          >
            {DIETARY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Spice */}
        <div>
          <label
            htmlFor={`${idPrefix}-spice`}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em] text-[#1d2b53]/75"
          >
            Spice level
          </label>
          <select
            id={`${idPrefix}-spice`}
            value={filters.spice}
            onChange={(e) =>
              onChange({ ...filters, spice: e.target.value as SpiceLevel | 'all' })
            }
            className="w-full rounded-xl border border-[#1d2b53]/18 bg-white px-3.5 py-2.5 text-sm text-[#202430]"
          >
            {SPICE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Price range */}
        <div>
          <label
            htmlFor={`${idPrefix}-price`}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em] text-[#1d2b53]/75"
          >
            Price range
          </label>
          <select
            id={`${idPrefix}-price`}
            value={filters.priceRange}
            onChange={(e) =>
              onChange({ ...filters, priceRange: e.target.value as PriceRangeOption })
            }
            className="w-full rounded-xl border border-[#1d2b53]/18 bg-white px-3.5 py-2.5 text-sm text-[#202430]"
          >
            {PRICE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Sort */}
        <div>
          <label
            htmlFor={`${idPrefix}-sort`}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em] text-[#1d2b53]/75"
          >
            Sort by
          </label>
          <select
            id={`${idPrefix}-sort`}
            value={filters.sort}
            onChange={(e) => onChange({ ...filters, sort: e.target.value as SortOption })}
            className="w-full rounded-xl border border-[#1d2b53]/18 bg-white px-3.5 py-2.5 text-sm text-[#202430]"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
