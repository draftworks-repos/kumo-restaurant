import { useState } from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
import { DINING_EXPERIENCES, type DiningExperience } from '../../data/menu';
import { buildExperienceBookingUrl } from '../../utils/chat';
import { formatRupees } from '../../utils/menuFilter';
import { AssetImage } from '../AssetImage';
import { Reveal } from '../Reveal';

function ExperiencePanel({
  experience,
  reversed,
}: {
  experience: DiningExperience;
  reversed: boolean;
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeImage = experience.images[selectedIndex] ?? experience.images[0];

  return (
    <Reveal>
      <div className="grid grid-cols-1 items-stretch gap-8 rounded-3xl bg-white p-5 shadow-kumo sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
        {/* Large photo + clickable thumbnails */}
        <div
          className={`flex flex-col justify-between gap-4 lg:col-span-7 ${
            reversed ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          <AssetImage
            assetKey={activeImage.assetKey}
            alt={`${experience.name} — ${activeImage.label}`}
            className="aspect-[4/3] w-full shadow-kumo-soft md:aspect-[16/11]"
          />

          <div
            className="grid grid-cols-3 gap-3 sm:gap-4"
            role="group"
            aria-label={`${experience.name} gallery thumbnails`}
          >
            {experience.images.map((img, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={img.assetKey}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-pressed={active}
                  aria-label={`View ${img.label} for ${experience.name}`}
                  className={`group overflow-hidden rounded-2xl border-2 transition-all ${
                    active
                      ? 'border-[#d9432b] shadow-kumo-soft'
                      : 'border-transparent opacity-80 hover:opacity-100 hover:border-[#1d2b53]/30'
                  }`}
                >
                  <AssetImage
                    assetKey={img.assetKey}
                    alt={img.label}
                    rounded="rounded-[14px]"
                    className="aspect-[4/3] w-full"
                    imgClassName="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Details panel */}
        <div
          className={`flex flex-col justify-between lg:col-span-5 ${
            reversed ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.04em] text-[#6f8a45]">
              {experience.serving}
            </p>
            <div className="mt-2 flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="font-display text-3xl font-semibold text-[#1d2b53]">
                {experience.name}
              </h3>
              <span className="font-display text-3xl font-semibold tabular-nums text-[#d9432b]">
                {formatRupees(experience.price)}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#202430]/82 md:text-[15px]">
              {experience.description}
            </p>

            <div className="mt-6 border-t border-[#1d2b53]/12 pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#1d2b53]/70">
                What’s included
              </p>
              <ul className="mt-3.5 space-y-2.5">
                {experience.included.map((line) => (
                  <li key={line} className="flex items-start gap-2.5 text-sm text-[#202430]">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e6ecd9] text-[#455828]">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-4">
            <a
              href={buildExperienceBookingUrl(experience.name, experience.price)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#d9432b] px-7 py-3.5 text-sm font-semibold text-[#f7f8f4] shadow-kumo-soft transition-all hover:bg-[#b93520] hover:-translate-y-0.5 sm:w-auto"
            >
              <span>Book {experience.name}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function DiningExperiencesSection() {
  return (
    <section className="bg-[#f7deda]/45 py-20 pattern-seigaiha-sakura md:py-24 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 md:px-12">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-[#6f8a45]">By Reservation</p>
          <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.35rem)] font-semibold text-[#1d2b53] text-balance">
            Exclusive Dining Experiences
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#202430]/82">
            Two thoughtfully paced menus designed for lingering evenings. Select any thumbnail below to preview the courses and seating.
          </p>
        </Reveal>

        <div className="mt-12 space-y-10 lg:space-y-14">
          {DINING_EXPERIENCES.map((exp, idx) => (
            <ExperiencePanel key={exp.id} experience={exp} reversed={idx % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
