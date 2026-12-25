import { useState } from 'react';
import { SlidersHorizontal, ArrowUpRight } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS, type MenuCategory } from '../../data/menu';
import { buildDishOrderUrl } from '../../utils/chat';
import { formatRupees } from '../../utils/menuFilter';
import { AssetImage } from '../AssetImage';
import { BottomDrawer } from '../BottomDrawer';
import { Reveal } from '../Reveal';
import { StarRating } from '../StarRating';

export function KitchenFavourites() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('Nigiri');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const visibleItems = MENU_ITEMS.filter((item) => item.category === activeCategory).slice(0, 4);

  const selectCategory = (cat: MenuCategory) => {
    setActiveCategory(cat);
    setDrawerOpen(false);
  };

  return (
    <section
      id="favourites"
      className="relative bg-[#f7deda]/50 py-20 pattern-seigaiha-sakura md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-12">
        <Reveal className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#6f8a45]">From the Counter &amp; Kitchen</p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.35rem)] font-semibold leading-[1.12] text-[#1d2b53] text-balance">
              Kitchen Favourites
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#202430]/82">
              Choose a chapter from our daily preparation — each plate rolled, torched, or poured to order.
            </p>
          </div>

          {/* Below 1024px: single Categories button opening bottom drawer */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-expanded={drawerOpen}
            className="inline-flex items-center gap-2.5 rounded-2xl border border-[#1d2b53]/20 bg-white px-5 py-3 text-sm font-semibold text-[#1d2b53] shadow-kumo-soft transition-colors hover:bg-[#1d2b53] hover:text-[#f7f8f4] lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4 text-[#d9432b]" aria-hidden="true" />
            <span>Categories: {activeCategory}</span>
          </button>
        </Reveal>

        {/* 1024px and up: horizontal category tabs */}
        <div
          role="tablist"
          aria-label="Kitchen favourite categories"
          className="no-scrollbar mt-10 hidden items-center gap-2 overflow-x-auto pb-2 lg:flex"
        >
          {MENU_CATEGORIES.map((category) => {
            const isSelected = category === activeCategory;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`whitespace-nowrap shrink-0 rounded-2xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                  isSelected
                    ? 'bg-[#1d2b53] text-[#f7f8f4] shadow-kumo-soft'
                    : 'border border-[#1d2b53]/15 bg-white/85 text-[#1d2b53] hover:border-[#d9432b]/50 hover:bg-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Alternating rows: large photo with overlapping white card */}
        <div className="mt-12 space-y-12 md:space-y-16 lg:mt-14">
          {visibleItems.map((item, idx) => {
            const imageLeft = idx % 2 === 0;
            return (
              <Reveal key={item.id} delayMs={idx * 60}>
                <article className="relative grid grid-cols-1 items-center lg:grid-cols-12">
                  {/* Image column */}
                  <div
                    className={`relative z-0 lg:row-start-1 lg:col-span-7 ${
                      imageLeft ? 'lg:col-start-1' : 'lg:col-start-6'
                    }`}
                  >
                    <AssetImage
                      assetKey={item.assetKey}
                      alt={item.name}
                      className="aspect-[4/3] w-full shadow-kumo md:aspect-[16/10]"
                    />
                  </div>

                  {/* Overlapping white text card */}
                  <div
                    className={`relative z-10 -mt-10 mx-4 rounded-2xl bg-white p-6 shadow-kumo sm:mx-8 sm:p-8 lg:row-start-1 lg:mx-0 lg:mt-0 lg:p-9 lg:col-span-6 ${
                      imageLeft ? 'lg:col-start-7 lg:-ml-16' : 'lg:col-start-1 lg:-mr-16'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#4b5263]">
                      <span>
                        {item.japaneseName} · {item.dietary === 'veg' ? 'Vegetarian' : item.dietary === 'seafood' ? 'Seafood' : 'Chicken'}
                        {item.pieces ? ` · ${item.pieces}` : ''}
                      </span>
                      <StarRating rating={item.rating} isSample={item.isSampleRating} />
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-semibold leading-snug text-[#1d2b53] md:text-3xl">
                      {item.name}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#202430]/82 md:text-[15px]">
                      {item.description}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#1d2b53]/10 pt-5">
                      <span className="font-display text-2xl font-semibold tabular-nums text-[#1d2b53]">
                        {formatRupees(item.price)}
                      </span>
                      <a
                        href={buildDishOrderUrl(item.name, item.price)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-2xl bg-[#d9432b] px-5 py-2.5 text-sm font-semibold text-[#f7f8f4] transition-all hover:bg-[#b93520] hover:-translate-y-0.5"
                      >
                        <span>Order</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Bottom drawer for category selection below 1024px */}
      <BottomDrawer
        id="home-categories-drawer"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Categories"
      >
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {MENU_CATEGORIES.map((category) => {
            const isSelected = category === activeCategory;
            const count = MENU_ITEMS.filter((m) => m.category === category).length;
            return (
              <button
                key={category}
                type="button"
                onClick={() => selectCategory(category)}
                className={`flex items-center justify-between rounded-2xl border px-5 py-4 text-left text-base font-semibold transition-colors ${
                  isSelected
                    ? 'border-[#1d2b53] bg-[#1d2b53] text-[#f7f8f4]'
                    : 'border-[#1d2b53]/15 bg-white text-[#1d2b53] hover:bg-[#f7deda]/55'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`text-xs font-medium tabular-nums ${
                    isSelected ? 'text-[#f7deda]' : 'text-[#4b5263]'
                  }`}
                >
                  {count} dishes
                </span>
              </button>
            );
          })}
        </div>
      </BottomDrawer>
    </section>
  );
}
