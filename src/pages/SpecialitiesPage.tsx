import { ArrowUpRight } from 'lucide-react';
import { MENU_ITEMS } from '../data/menu';
import { buildDishOrderUrl } from '../utils/chat';
import { formatRupees } from '../utils/menuFilter';
import { PageHero } from '../components/PageHero';
import { AssetImage } from '../components/AssetImage';
import { Reveal } from '../components/Reveal';
import { StarRating } from '../components/StarRating';
import { DiningExperiencesSection } from '../components/home/DiningExperiencesSection';

export function SpecialitiesPage() {
  const highlights = MENU_ITEMS.filter((item) =>
    [
      'pick-sashimi',
      'nigiri-tuna',
      'roll-dragon',
      'roll-volcano',
      'drink-sake',
      'drink-sake-flight',
    ].includes(item.id)
  );

  return (
    <>
      <PageHero
        kicker="Specialities"
        title="Counter Signatures & Rare Pours"
        subtitle="Seasonal sashimi cuts, torched aburi nigiri, and small-batch sake selections that define Kumo’s evening service."
        assetKey="nigiri_salmon"
        assetAlt="Aburi salmon nigiri crafted at Kumo"
        ctaLabel="Reserve Counter Seat"
        ctaTo="/reserve"
      />

      <section className="bg-[#f7f8f4] py-20 md:py-24">
        <div className="mx-auto max-w-[1280px] px-6 md:px-12">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-semibold text-[#6f8a45]">Crafted in Small Batches</p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.1rem)] font-semibold text-[#1d2b53]">
              House Highlights
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#202430]/82">
              Every highlight is prepared to order when you are seated. Ratings shown are sample figures until live guest reviews are added.
            </p>
          </Reveal>

          <div className="mt-14 space-y-14">
            {highlights.map((item, idx) => {
              const imgLeft = idx % 2 === 0;
              return (
                <Reveal key={item.id} delayMs={50}>
                  <article className="grid grid-cols-1 items-center lg:grid-cols-12">
                    <div
                      className={`relative z-0 lg:row-start-1 lg:col-span-7 ${
                        imgLeft ? 'lg:col-start-1' : 'lg:col-start-6'
                      }`}
                    >
                      <AssetImage
                        assetKey={item.assetKey}
                        alt={item.name}
                        className="aspect-[4/3] w-full shadow-kumo md:aspect-[16/10]"
                      />
                    </div>
                    <div
                      className={`relative z-10 -mt-10 mx-4 rounded-2xl bg-white p-7 shadow-kumo sm:mx-8 lg:row-start-1 lg:mx-0 lg:mt-0 lg:p-10 lg:col-span-6 ${
                        imgLeft ? 'lg:col-start-7 lg:-ml-16' : 'lg:col-start-1 lg:-mr-16'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4b5263]">
                        <span className="font-semibold text-[#6f8a45]">{item.category}</span>
                        <StarRating rating={item.rating} isSample={item.isSampleRating} />
                      </div>
                      <h3 className="mt-3 font-display text-2xl font-semibold text-[#1d2b53] md:text-3xl">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#4b5263]">{item.japaneseName}</p>
                      <p className="mt-4 text-sm leading-relaxed text-[#202430]/84 md:text-base">
                        {item.description}
                      </p>
                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#1d2b53]/12 pt-5">
                        <span className="font-display text-2xl font-semibold tabular-nums text-[#1d2b53]">
                          {formatRupees(item.price)}
                        </span>
                        <a
                          href={buildDishOrderUrl(item.name, item.price)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-2xl bg-[#d9432b] px-6 py-3 text-sm font-semibold text-[#f7f8f4] hover:bg-[#b93520]"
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
      </section>

      <DiningExperiencesSection />
    </>
  );
}
