import { ArrowUpRight, Users, Check } from 'lucide-react';
import { DINING_EVENTS } from '../data/menu';
import { buildChatUrl } from '../utils/chat';
import { PageHero } from '../components/PageHero';
import { AssetImage } from '../components/AssetImage';
import { Reveal } from '../components/Reveal';
import { QuickReserveBanner } from '../components/home/QuickReserveBanner';

export function EventsPage() {
  return (
    <>
      <PageHero
        kicker="Dining Events"
        title="Gatherings Shaped Around the Counter"
        subtitle="From intimate birthdays in the Sakura suite to full counter buyouts and executive lunches, our team designs every menu around your table."
        assetKey="room_private"
        assetAlt="Sakura private dining room at Kumo"
        ctaLabel="Enquire via Reserve"
        ctaTo="/reserve"
      />

      <section className="bg-[#f7f8f4] py-20 md:py-24">
        <div className="mx-auto max-w-[1280px] px-6 md:px-12">
          <div className="space-y-16">
            {DINING_EVENTS.map((event, idx) => {
              const reversed = idx % 2 === 1;
              const enquireUrl = buildChatUrl(
                `Hello Kumo, I would like to enquire about hosting: ${event.title} (${event.capacity}). Please share available dates and sample menus.`
              );
              return (
                <Reveal key={event.id}>
                  <article
                    id={event.id}
                    className="grid scroll-mt-24 grid-cols-1 items-center gap-8 rounded-3xl bg-white p-6 shadow-kumo sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10"
                  >
                    <div
                      className={`lg:col-span-6 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
                    >
                      <AssetImage
                        assetKey={event.assetKey}
                        alt={event.title}
                        className="aspect-[4/3] w-full shadow-kumo-soft"
                      />
                    </div>
                    <div
                      className={`lg:col-span-6 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}
                    >
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-[#6f8a45]">
                        <span className="inline-flex items-center gap-1.5">
                          <Users className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{event.capacity}</span>
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#1d2b53]/75">{event.priceNote}</span>
                      </div>
                      <h2 className="mt-3 font-display text-3xl font-semibold text-[#1d2b53]">
                        {event.title}
                      </h2>
                      <p className="mt-1 text-sm font-medium text-[#d9432b]">
                        {event.subtitle}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-[#202430]/85 md:text-base">
                        {event.description}
                      </p>
                      <ul className="mt-6 space-y-2.5 border-t border-[#1d2b53]/12 pt-5">
                        {event.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-[#202430]">
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e6ecd9] text-[#455828]">
                              <Check className="h-3 w-3" aria-hidden="true" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-8">
                        <a
                          href={enquireUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-2xl bg-[#d9432b] px-6 py-3 text-sm font-semibold text-[#f7f8f4] hover:bg-[#b93520]"
                        >
                          <span>Enquire Now</span>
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

      <QuickReserveBanner />
    </>
  );
}
