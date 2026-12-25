import { Link } from 'react-router-dom';
import type { AssetKey } from '../data/assets';
import { AssetImage } from './AssetImage';
import { Reveal } from './Reveal';

interface PageHeroProps {
  kicker: string;
  title: string;
  subtitle: string;
  assetKey: AssetKey;
  assetAlt: string;
  ctaLabel?: string;
  ctaTo?: string;
}

export function PageHero({
  kicker,
  title,
  subtitle,
  assetKey,
  assetAlt,
  ctaLabel,
  ctaTo,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#f7deda]/55 pb-14 pt-10 pattern-seigaiha-sakura md:pb-20 md:pt-14">
      <div className="mx-auto max-w-[1280px] px-6 md:px-12">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-medium text-[#1d2b53]/75">
          <Link to="/" className="hover:text-[#d9432b]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#1d2b53]">{kicker}</span>
        </nav>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-6">
            <p className="text-sm font-semibold tracking-[0.04em] text-[#6f8a45]">
              {kicker}
            </p>
            <h1 className="mt-3 max-w-xl font-display text-[clamp(2.4rem,5vw,4.25rem)] font-semibold leading-[1.08] tracking-tight text-[#1d2b53] text-balance">
              {title}
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#202430]/85 md:text-lg">
              {subtitle}
            </p>
            {ctaLabel && ctaTo && (
              <div className="mt-8">
                <Link
                  to={ctaTo}
                  className="inline-flex items-center justify-center rounded-2xl bg-[#d9432b] px-7 py-3.5 text-sm font-semibold text-[#f7f8f4] shadow-kumo-soft transition-all hover:bg-[#b93520] hover:-translate-y-0.5"
                >
                  {ctaLabel}
                </Link>
              </div>
            )}
          </Reveal>

          <Reveal delayMs={100} className="relative lg:col-span-6">
            <AssetImage
              assetKey={assetKey}
              alt={assetAlt}
              loading="eager"
              className="aspect-[4/3] w-full shadow-kumo md:aspect-[16/11]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
