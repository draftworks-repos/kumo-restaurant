import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AssetImage } from '../components/AssetImage';
import { Reveal } from '../components/Reveal';

export function NotFoundPage() {
  return (
    <section className="bg-[#f7f8f4] py-20 pattern-seigaiha-light md:py-28">
      <div className="mx-auto max-w-[1100px] px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="text-sm font-semibold text-[#d9432b]">Page Not Found · 404</p>
            <h1 className="mt-3 font-display text-[clamp(2.5rem,5vw,4.2rem)] font-semibold leading-[1.08] text-[#1d2b53]">
              This Course Isn’t on Tonight’s Menu
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#202430]/82">
              The page you were looking for may have moved or no longer exists. Return home or browse our full seasonal menu below.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#1d2b53] px-6 py-3.5 text-sm font-semibold text-[#f7f8f4] hover:bg-[#d9432b]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Home</span>
              </Link>
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 rounded-2xl border border-[#1d2b53]/25 bg-white px-6 py-3.5 text-sm font-semibold text-[#1d2b53] hover:bg-[#f7deda]/50"
              >
                <span>View Menu</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-6">
            <AssetImage
              assetKey="start_miso"
              alt="Warm bowl of white miso soup"
              loading="eager"
              className="aspect-[4/3] w-full shadow-kumo"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
