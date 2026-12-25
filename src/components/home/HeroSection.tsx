import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import { AssetImage } from '../AssetImage';
import { Reveal } from '../Reveal';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#f7f8f4] pb-16 pt-8 pattern-seigaiha-light sm:pb-20 md:pt-12 lg:pb-20 lg:pt-10 min-[1200px]:pb-24">
      {/* Subtle sakura ambient bloom behind hero right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-[420px] w-[420px] rounded-full bg-[#f7deda]/75 blur-3xl lg:h-[560px] lg:w-[560px]"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-6">
          {/* Left headline column */}
          <Reveal className="relative z-20 lg:col-span-6 lg:pr-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#6f8a45]/30 bg-[#e6ecd9]/80 px-4 py-1.5 text-xs font-semibold tracking-[0.04em] text-[#455828]">
              <span>Seasonal Omakase &amp; Sushi Bar</span>
            </div>

            <h1 className="mt-6 max-w-xl font-display text-[clamp(2.65rem,5.4vw,4.75rem)] font-semibold leading-[1.06] tracking-tight text-[#1d2b53] text-balance">
              Quiet Craft, Sliced Fresh Each Evening
            </h1>

            <p className="mt-6 max-w-md text-base leading-relaxed text-[#202430]/85 md:text-lg">
              Warm red-vinegar rice, morning-market seafood, and calm Japanese hospitality — plated on hand-thrown porcelain beside the hinoki counter.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/menu"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#d9432b] px-7 py-3.5 text-sm font-semibold text-[#f7f8f4] shadow-kumo-soft transition-all hover:bg-[#b93520] hover:-translate-y-0.5"
              >
                <span>View Menu</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/reserve"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#1d2b53]/25 bg-white px-7 py-3.5 text-sm font-semibold text-[#1d2b53] shadow-kumo-soft transition-all hover:border-[#1d2b53] hover:bg-[#f7deda]/45 hover:-translate-y-0.5"
              >
                <Calendar className="h-4 w-4 text-[#d9432b]" aria-hidden="true" />
                <span>Reserve</span>
              </Link>
            </div>

            <div className="mt-10 flex max-w-md flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#1d2b53]/12 pt-5 pr-4 text-xs font-medium text-[#4b5263] lg:max-w-[440px]">
              <span>12-seat Hinoki Counter</span>
              <span aria-hidden="true">·</span>
              <span>Indiranagar, Bengaluru</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Tue – Sun, 12:30 PM onward</span>
            </div>
          </Reveal>

          {/* Right visual composition: curved hero_main + overlapping rotating round hero_plate */}
          <Reveal delayMs={120} className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-[600px] lg:max-w-none">
              <AssetImage
                assetKey="hero_main"
                alt="Handcrafted sushi platter styled at Kumo"
                loading="eager"
                rounded="hero-curved-frame"
                className="aspect-[4/3] w-full shadow-kumo lg:aspect-[10/11] lg:max-h-[600px]"
              />

              {/* Rotating round hero_plate overlapping both text side and hero_main */}
              <div className="relative z-30 -mt-16 ml-4 flex items-center gap-4 sm:-mt-24 sm:ml-6 lg:absolute lg:-bottom-10 lg:-left-10 lg:mt-0 lg:ml-0">
                <div className="rounded-full bg-[#f7f8f4] p-2.5 shadow-kumo-lift">
                  <div className="h-28 w-28 overflow-hidden rounded-full sm:h-36 sm:w-36 lg:h-36 lg:w-36 animate-plate-spin">
                    <AssetImage
                      assetKey="hero_plate"
                      alt="Overhead round sushi plate slowly rotating"
                      loading="eager"
                      rounded="rounded-full"
                      className="h-full w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
