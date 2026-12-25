import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import { SITE_CONFIG } from '../../data/config';
import { AssetImage } from '../AssetImage';
import { Reveal } from '../Reveal';

export function StorySection() {
  const hasVideo = Boolean(SITE_CONFIG.videoUrl && SITE_CONFIG.videoUrl.trim().length > 0);

  return (
    <section className="bg-[#f7f8f4] py-20 md:py-24 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Overlapping photo collage */}
          <Reveal className="relative lg:col-span-7">
            <div className="relative pb-16 sm:pb-20 lg:pb-14">
              <div className="relative">
                <AssetImage
                  assetKey="story_chef_hands"
                  alt="Sushi chef carefully shaping nigiri by hand"
                  className="aspect-[4/3] w-full shadow-kumo md:w-[86%]"
                />
                {/* Show play button ONLY when a video link is set in config */}
                {hasVideo && (
                  <a
                    href={SITE_CONFIG.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Play kitchen story film"
                    className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#f7f8f4]/95 text-[#d9432b] shadow-kumo-lift transition-transform hover:scale-110 md:left-[43%]"
                  >
                    <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
                  </a>
                )}
              </div>

              {/* Overlapping story_room & story_table */}
              <div className="mt-4 grid grid-cols-2 gap-4 sm:absolute sm:bottom-0 sm:right-0 sm:mt-0 sm:w-[68%] lg:w-[62%]">
                <AssetImage
                  assetKey="story_room"
                  alt="Kumo dining room ambient lighting"
                  className="aspect-[4/3] w-full border-4 border-[#f7f8f4] shadow-kumo"
                />
                <AssetImage
                  assetKey="story_table"
                  alt="Hand-thrown ceramic table setting"
                  className="aspect-[4/3] w-full translate-y-4 border-4 border-[#f7f8f4] shadow-kumo sm:translate-y-6"
                />
              </div>
            </div>
          </Reveal>

          {/* Editorial copy */}
          <Reveal delayMs={100} className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#6f8a45]">Our Story</p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.12] text-[#1d2b53] text-balance">
              Rooted in Patience, Served at Body Warmth
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#202430]/85">
              Every morning starts before dawn with washed Koshihikari rice, slow-steeped kombu dashi, and a quiet check of the coastal catch. At Kumo, restraint lets sweetness, texture, and aroma speak for themselves.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#4b5263]">
              Whether you sit at the twelve-seat hinoki counter or linger over a carafe in the porcelain dining room, each plate arrives paced to your table rather than the clock.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4 border-y border-[#1d2b53]/12 py-5">
              <div>
                <p className="font-display text-2xl font-semibold tabular-nums text-[#1d2b53]">12</p>
                <p className="text-xs text-[#4b5263]">Counter seats</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold tabular-nums text-[#1d2b53]">12h</p>
                <p className="text-xs text-[#4b5263]">Dashi simmer</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold tabular-nums text-[#1d2b53]">2020</p>
                <p className="text-xs text-[#4b5263]">Opened</p>
              </div>
            </div>

            <div className="mt-8">
              <Link
                to="/story"
                className="inline-flex items-center gap-2 rounded-2xl border border-[#1d2b53]/25 bg-white px-7 py-3.5 text-sm font-semibold text-[#1d2b53] shadow-kumo-soft transition-all hover:border-[#1d2b53] hover:bg-[#1d2b53] hover:text-[#f7f8f4]"
              >
                <span>Our Story</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
