import { ArrowUpRight } from 'lucide-react';
import { MENU_ITEMS } from '../../data/menu';
import { buildDishOrderUrl } from '../../utils/chat';
import { formatRupees } from '../../utils/menuFilter';
import { AssetImage } from '../AssetImage';
import { Reveal } from '../Reveal';
import { StarRating } from '../StarRating';

export function ChefSignatures() {
  const picks = MENU_ITEMS.filter((item) => item.chefSignature).slice(0, 3);
  const [first, middle, third] = picks;

  return (
    <section className="relative bg-[#f7f8f4] py-20 pattern-seigaiha-light md:py-24 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 md:px-12">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-[#6f8a45]">Curated Daily</p>
          <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.35rem)] font-semibold text-[#1d2b53] text-balance">
            Chef’s Signatures
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#202430]/82">
            Three signature rolls balancing warm crunch, chilled freshness, and house glazes. Ratings shown are sample figures until guest reviews are added.
          </p>
        </Reveal>

        {/* Three staggered columns mixing photo and text blocks, middle column offset lower */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3 md:items-start lg:gap-10">
          {/* Column 1: Photo top, white card below */}
          {first && (
            <Reveal delayMs={40}>
              <article className="group flex flex-col">
                <AssetImage
                  assetKey={first.assetKey}
                  alt={first.name}
                  className="aspect-[4/4.2] w-full shadow-kumo"
                />
                <div className="relative z-10 -mt-8 mx-4 rounded-2xl bg-white p-6 shadow-kumo-soft">
                  <StarRating rating={first.rating} isSample={first.isSampleRating} />
                  <h3 className="mt-3 font-display text-2xl font-semibold text-[#1d2b53]">
                    {first.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#202430]/82">
                    {first.description}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-[#1d2b53]/10 pt-4">
                    <span className="font-display text-xl font-semibold tabular-nums text-[#1d2b53]">
                      {formatRupees(first.price)}
                    </span>
                    <a
                      href={buildDishOrderUrl(first.name, first.price)}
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
          )}

          {/* Column 2 (middle, offset lower): Text block top, photo bottom */}
          {middle && (
            <Reveal delayMs={120} className="md:mt-16">
              <article className="group flex flex-col">
                <div className="relative z-10 mx-4 rounded-2xl bg-[#f7deda] p-6 shadow-kumo-soft md:mx-0">
                  <StarRating rating={middle.rating} isSample={middle.isSampleRating} />
                  <h3 className="mt-3 font-display text-2xl font-semibold text-[#1d2b53]">
                    {middle.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#202430]/85">
                    {middle.description}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-[#1d2b53]/12 pt-4">
                    <span className="font-display text-xl font-semibold tabular-nums text-[#1d2b53]">
                      {formatRupees(middle.price)}
                    </span>
                    <a
                      href={buildDishOrderUrl(middle.name, middle.price)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#d9432b] px-4 py-2 text-xs font-semibold text-[#f7f8f4] transition-colors hover:bg-[#b93520]"
                    >
                      <span>Order</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
                <div className="-mt-6 mx-0 md:mx-3">
                  <AssetImage
                    assetKey={middle.assetKey}
                    alt={middle.name}
                    className="aspect-[4/4.2] w-full shadow-kumo"
                  />
                </div>
              </article>
            </Reveal>
          )}

          {/* Column 3: Photo top, white card below */}
          {third && (
            <Reveal delayMs={200}>
              <article className="group flex flex-col">
                <AssetImage
                  assetKey={third.assetKey}
                  alt={third.name}
                  className="aspect-[4/4.2] w-full shadow-kumo"
                />
                <div className="relative z-10 -mt-8 mx-4 rounded-2xl bg-white p-6 shadow-kumo-soft">
                  <StarRating rating={third.rating} isSample={third.isSampleRating} />
                  <h3 className="mt-3 font-display text-2xl font-semibold text-[#1d2b53]">
                    {third.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#202430]/82">
                    {third.description}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-[#1d2b53]/10 pt-4">
                    <span className="font-display text-xl font-semibold tabular-nums text-[#1d2b53]">
                      {formatRupees(third.price)}
                    </span>
                    <a
                      href={buildDishOrderUrl(third.name, third.price)}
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
          )}
        </div>
      </div>
    </section>
  );
}
