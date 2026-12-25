import { useMemo, useState } from 'react';
import { SlidersHorizontal, ArrowUpRight, Flame, RotateCcw } from 'lucide-react';
import { MENU_ITEMS } from '../data/menu';
import {
  DEFAULT_MENU_FILTERS,
  countActiveFilters,
  filterAndSortMenu,
  formatRupees,
  type MenuFilterState,
} from '../utils/menuFilter';
import { buildDishOrderUrl } from '../utils/chat';
import { PageHero } from '../components/PageHero';
import { AssetImage } from '../components/AssetImage';
import { BottomDrawer } from '../components/BottomDrawer';
import { MenuFilterControls } from '../components/MenuFilterControls';
import { StarRating } from '../components/StarRating';
import { Reveal } from '../components/Reveal';

export function MenuPage() {
  const [filters, setFilters] = useState<MenuFilterState>(DEFAULT_MENU_FILTERS);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const filteredItems = useMemo(() => filterAndSortMenu(MENU_ITEMS, filters), [filters]);
  const activeCount = countActiveFilters(filters);

  const clearAll = () => setFilters(DEFAULT_MENU_FILTERS);

  return (
    <>
      <PageHero
        kicker="Full Menu"
        title="Seasonal Rolls, Nigiri & Warm Bowls"
        subtitle="Explore every dish across our counter and kitchen. Ratings shown are sample figures until real guest reviews are connected."
        assetKey="sashimi_platter"
        assetAlt="Assorted seasonal sashimi platter on porcelain"
      />

      <section className="bg-[#f7f8f4] py-14 md:py-20">
        <div className="mx-auto max-w-[1280px] px-6 md:px-12">
          {/* Desktop 1024px+: filters visible directly */}
          <div className="hidden rounded-3xl border border-[#1d2b53]/12 bg-[#f7deda]/40 p-7 shadow-kumo-soft lg:block">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <h2 className="font-display text-xl font-semibold text-[#1d2b53]">
                  Refine the Menu
                </h2>
                <span className="text-xs font-medium text-[#4b5263] tabular-nums">
                  · {filteredItems.length} of {MENU_ITEMS.length} dishes
                </span>
              </div>
              {activeCount > 0 && (
                <button
                  type="button"
                  onClick={clearAll}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#d9432b] hover:text-[#b93520]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Clear filters ({activeCount})</span>
                </button>
              )}
            </div>
            <MenuFilterControls
              idPrefix="desktop-menu"
              filters={filters}
              onChange={setFilters}
            />
          </div>

          {/* Below 1024px: ONE Filters button with active count opening bottom drawer */}
          <div className="flex items-center justify-between gap-4 lg:hidden">
            <p className="text-sm font-medium text-[#4b5263] tabular-nums">
              Showing {filteredItems.length} of {MENU_ITEMS.length} dishes
            </p>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#1d2b53] px-5 py-3 text-sm font-semibold text-[#f7f8f4] shadow-kumo-soft transition-colors hover:bg-[#d9432b]"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              <span>Filters{activeCount > 0 ? ` (${activeCount})` : ''}</span>
            </button>
          </div>

          {/* Results grid */}
          {filteredItems.length === 0 ? (
            <div className="mt-12 rounded-3xl border border-[#1d2b53]/15 bg-white p-12 text-center shadow-kumo-soft">
              <p className="font-display text-2xl font-semibold text-[#1d2b53]">
                No dishes match those filters
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#4b5263]">
                Try removing a category or spice constraint to explore more seasonal plates from the kitchen.
              </p>
              <button
                type="button"
                onClick={clearAll}
                className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-[#d9432b] px-6 py-3 text-sm font-semibold text-[#f7f8f4] hover:bg-[#b93520]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Clear all filters</span>
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-12 xl:grid-cols-3">
              {filteredItems.map((item, idx) => (
                <Reveal key={item.id} delayMs={Math.min(idx * 35, 210)}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-kumo-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-kumo">
                    <AssetImage
                      assetKey={item.assetKey}
                      alt={item.name}
                      rounded="rounded-t-2xl"
                      className="aspect-[4/3] w-full"
                      imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4b5263]">
                        <span className="font-medium text-[#6f8a45]">
                          {item.category} · {item.dietary === 'veg' ? 'Veg' : item.dietary === 'seafood' ? 'Seafood' : 'Chicken'}
                        </span>
                        {item.spice !== 'mild' && (
                          <span className="inline-flex items-center gap-1 font-medium text-[#d9432b]">
                            <Flame className="h-3 w-3" aria-hidden="true" />
                            <span>{item.spice === 'hot' ? 'Hot' : 'Medium'}</span>
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2 font-display text-xl font-semibold text-[#1d2b53]">
                        {item.name}
                      </h3>
                      <p className="text-xs text-[#4b5263]/85">
                        {item.japaneseName}
                        {item.pieces ? ` · ${item.pieces}` : ''}
                      </p>

                      <p className="mt-3 flex-1 text-sm leading-relaxed text-[#202430]/82">
                        {item.description}
                      </p>

                      <div className="mt-4">
                        <StarRating rating={item.rating} isSample={item.isSampleRating} />
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-[#1d2b53]/10 pt-4">
                        <span className="font-display text-2xl font-semibold tabular-nums text-[#1d2b53]">
                          {formatRupees(item.price)}
                        </span>
                        <a
                          href={buildDishOrderUrl(item.name, item.price)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#d9432b] px-4 py-2 text-xs font-semibold text-[#f7f8f4] transition-colors hover:bg-[#b93520]"
                        >
                          <span>Order</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Mobile / tablet bottom drawer (<1024px) */}
      <BottomDrawer
        id="menu-filters-drawer"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Filters"
        footer={
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={clearAll}
              className="flex-1 rounded-2xl border border-[#1d2b53]/20 bg-[#f7f8f4] px-5 py-3 text-sm font-semibold text-[#1d2b53] hover:bg-[#f7deda]"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="flex-[2] rounded-2xl bg-[#d9432b] px-5 py-3 text-sm font-semibold text-[#f7f8f4] hover:bg-[#b93520]"
            >
              Show results ({filteredItems.length})
            </button>
          </div>
        }
      >
        <MenuFilterControls
          idPrefix="drawer-menu"
          filters={filters}
          onChange={setFilters}
          compact
        />
      </BottomDrawer>
    </>
  );
}
