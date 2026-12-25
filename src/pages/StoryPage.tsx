import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import { SITE_CONFIG } from '../data/config';
import { STORY_MILESTONES } from '../data/menu';
import { PageHero } from '../components/PageHero';
import { AssetImage } from '../components/AssetImage';
import { Reveal } from '../components/Reveal';

const PILLARS = [
  {
    number: '01',
    title: 'Warm Shari, Chilled Cut',
    body: 'We season short-grain Koshihikari rice with aged red and white vinegars, keeping it gently warm so every slice of fish opens naturally on the palate.',
  },
  {
    number: '02',
    title: 'Porcelain & Tactile Silence',
    body: 'Every dish is plated on hand-thrown stoneware chosen for cool glaze contrast, gentle rim weight, and calm visual harmony.',
  },
  {
    number: '03',
    title: 'Seasonal Restraint',
    body: 'Rather than overwhelming a roll with heavy sauces, we balance citrus zest, fresh herbs, toasted sesame, and house-brewed nikiri.',
  },
];

export function StoryPage() {
  const hasVideo = Boolean(SITE_CONFIG.videoUrl && SITE_CONFIG.videoUrl.trim().length > 0);

  return (
    <>
      <PageHero
        kicker="Our Story"
        title="Crafted Slowly, Shared Warmly"
        subtitle="Born from an obsession with clean broths, quiet wood interiors, and thoughtful Japanese service."
        assetKey="story_chef_hands"
        assetAlt="Chef preparing fresh nigiri at the Kumo counter"
        ctaLabel="Explore the Menu"
        ctaTo="/menu"
      />

      {/* Philosophy pillars */}
      <section className="bg-[#f7f8f4] py-20 md:py-24">
        <div className="mx-auto max-w-[1280px] px-6 md:px-12">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-semibold text-[#6f8a45]">Philosophy</p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.15rem)] font-semibold text-[#1d2b53]">
              Three Principles Behind Every Course
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.number} delayMs={idx * 70}>
                <div className="h-full rounded-2xl border border-[#1d2b53]/12 bg-white p-8 shadow-kumo-soft">
                  <span className="font-display text-3xl font-semibold text-[#d9432b]/80">
                    {pillar.number}.
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-[#1d2b53]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#202430]/82">
                    {pillar.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Kitchen gallery & optional video */}
      <section className="bg-[#f7deda]/50 py-20 pattern-seigaiha-sakura md:py-24">
        <div className="mx-auto max-w-[1280px] px-6 md:px-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <Reveal className="relative lg:col-span-7">
              <div className="relative">
                <AssetImage
                  assetKey="story_room"
                  alt="Evening ambience inside Kumo"
                  className="aspect-[16/11] w-full shadow-kumo"
                />
                {hasVideo && (
                  <a
                    href={SITE_CONFIG.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Play Kumo story video"
                    className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#d9432b] shadow-kumo-lift transition-transform hover:scale-110"
                  >
                    <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
                  </a>
                )}
              </div>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-5">
              <AssetImage
                assetKey="story_table"
                alt="Minimal porcelain place setting at Kumo"
                className="aspect-[4/3] w-full shadow-kumo"
              />
              <p className="mt-6 text-base leading-relaxed text-[#202430]/85">
                Our dining room is named after the Japanese word for cloud — a quiet reminder that good hospitality feels weightless, attentive, and unhurried from the first warm towel to the last pour of roasted tea.
              </p>
              <Link
                to="/reserve"
                className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-[#1d2b53] px-6 py-3.5 text-sm font-semibold text-[#f7f8f4] hover:bg-[#d9432b]"
              >
                <span>Reserve Your Evening</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Timeline milestones */}
      <section className="bg-[#f7f8f4] py-20 md:py-24">
        <div className="mx-auto max-w-[1000px] px-6 md:px-12">
          <Reveal className="text-center">
            <p className="text-sm font-semibold text-[#6f8a45]">Timeline</p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-semibold text-[#1d2b53]">
              How Kumo Took Shape
            </h2>
          </Reveal>

          <ol className="mt-12 space-y-6">
            {STORY_MILESTONES.map((step, idx) => (
              <Reveal key={step.year} delayMs={idx * 60}>
                <li className="grid grid-cols-1 gap-4 rounded-2xl bg-white p-6 shadow-kumo-soft sm:grid-cols-12 sm:items-center sm:p-7">
                  <span className="font-display text-3xl font-semibold tabular-nums text-[#d9432b] sm:col-span-3">
                    {step.year}
                  </span>
                  <div className="sm:col-span-9">
                    <h3 className="font-display text-xl font-semibold text-[#1d2b53]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#202430]/82">
                      {step.detail}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
