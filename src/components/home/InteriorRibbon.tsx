import { INTERIOR_GALLERY } from '../../data/menu';
import { AssetImage } from '../AssetImage';
import { Reveal } from '../Reveal';

export function InteriorRibbon() {
  const repeated = [...INTERIOR_GALLERY, ...INTERIOR_GALLERY];

  return (
    <section className="overflow-hidden bg-[#f7f8f4] py-20 md:py-24">
      <div className="mx-auto max-w-[1280px] px-6 md:px-12">
        <Reveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-[#6f8a45]">The Space</p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3.6vw,2.9rem)] font-semibold text-[#1d2b53]">
              Porcelain, Cedar &amp; Lantern Light
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#4b5263]">
            Hover over any photograph to pause the gallery and take a closer look inside Kumo.
          </p>
        </Reveal>
      </div>

      {/* Scrolling ribbon at staggered heights, pauses on hover */}
      <div className="ribbon-wrapper no-scrollbar mt-12 overflow-hidden">
        <div className="animate-ribbon items-center gap-6 px-3 md:gap-8">
          {repeated.map((photo, index) => (
            <figure
              key={`${photo.id}-${index}`}
              className={`group relative w-[260px] shrink-0 sm:w-[320px] md:w-[360px] ${
                index % 3 === 1 ? 'mt-8 md:mt-12' : index % 3 === 2 ? '-mt-4 md:-mt-6' : ''
              }`}
            >
              <AssetImage
                assetKey={photo.assetKey}
                alt={photo.title}
                className={`w-full shadow-kumo transition-transform duration-500 group-hover:-translate-y-1 ${photo.heightClass}`}
              />
              <figcaption className="mt-3 px-1">
                <p className="font-display text-lg font-semibold text-[#1d2b53]">
                  {photo.title}
                </p>
                <p className="text-xs text-[#4b5263]">{photo.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
