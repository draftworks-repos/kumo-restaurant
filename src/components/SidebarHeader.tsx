import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Phone, MapPin } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../data/config';
import { KumoLogo } from './KumoLogo';
import { useDrawerState } from '../context/DrawerContext';

export function SidebarHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { registerDrawerOpen } = useDrawerState();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    registerDrawerOpen(menuOpen, 'mobile-menu');
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      registerDrawerOpen(false, 'mobile-menu');
      document.body.style.overflow = '';
    };
  }, [menuOpen, registerDrawerOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [menuOpen]);

  return (
    <>
      {/* 1200px and up: slim vertical left sidebar */}
      <aside
        aria-label="Primary sidebar navigation"
        className="fixed inset-y-0 left-0 z-40 hidden w-56 flex-col justify-between border-r border-[#1d2b53]/12 bg-[#f7f8f4]/96 px-7 py-9 backdrop-blur-sm min-[1200px]:flex"
      >
        <div>
          <KumoLogo />
          <div className="mt-4 h-px w-full bg-[#1d2b53]/10" />
        </div>

        <nav aria-label="Site sections" className="my-auto flex flex-col gap-2 py-8">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `group flex items-center justify-between rounded-xl px-3 py-2.5 text-[15px] font-medium transition-colors whitespace-nowrap ${
                isActive
                  ? 'bg-[#f7deda] text-[#1d2b53]'
                  : 'text-[#202430] hover:bg-[#f7deda]/55 hover:text-[#1d2b53]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span>Home</span>
                {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#d9432b]" aria-hidden="true" />}
              </>
            )}
          </NavLink>
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `group flex items-center justify-between rounded-xl px-3 py-2.5 text-[15px] font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#f7deda] text-[#1d2b53]'
                    : 'text-[#202430] hover:bg-[#f7deda]/55 hover:text-[#1d2b53]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{link.label}</span>
                  {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#d9432b]" aria-hidden="true" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="space-y-4">
          <div className="text-xs leading-relaxed text-[#4b5263]">
            <p className="font-medium text-[#1d2b53]">Tue – Sun</p>
            <p className="tabular-nums">12:30 PM – 11:00 PM</p>
          </div>
          <Link
            to="/reserve"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#d9432b] px-5 py-3 text-sm font-semibold text-[#f7f8f4] shadow-kumo-soft transition-all hover:bg-[#b93520] hover:-translate-y-0.5 whitespace-nowrap"
          >
            <span>Reserve</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </aside>

      {/* Below 1200px: sleek top bar with logo left, hamburger right */}
      <header className="sticky top-0 z-40 flex h-[72px] w-full items-center justify-between border-b border-[#1d2b53]/12 bg-[#f7f8f4]/95 px-5 backdrop-blur-md md:px-8 min-[1200px]:hidden">
        <KumoLogo />
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
          aria-controls="fullscreen-nav-menu"
          className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#1d2b53]/15 bg-white text-[#1d2b53] transition-colors hover:bg-[#f7deda]"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </header>

      {/* Full-screen navigation menu below 1200px */}
      {menuOpen && (
        <div
          id="fullscreen-nav-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#f7f8f4] px-6 py-5 pattern-seigaiha-light md:px-10 min-[1200px]:hidden"
        >
          <div className="flex items-center justify-between">
            <KumoLogo onClick={() => setMenuOpen(false)} />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#1d2b53]/15 bg-white text-[#1d2b53] transition-colors hover:bg-[#f7deda]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="my-10 flex flex-col gap-3">
            <NavLink
              to="/"
              end
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `font-display text-3xl font-semibold tracking-tight transition-colors sm:text-4xl ${
                  isActive ? 'text-[#d9432b]' : 'text-[#1d2b53] hover:text-[#d9432b]'
                }`
              }
            >
              Home
            </NavLink>
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `font-display text-3xl font-semibold tracking-tight transition-colors sm:text-4xl ${
                    isActive ? 'text-[#d9432b]' : 'text-[#1d2b53] hover:text-[#d9432b]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="space-y-5 border-t border-[#1d2b53]/12 pt-6">
            <Link
              to="/reserve"
              onClick={() => setMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#d9432b] px-6 py-4 text-base font-semibold text-[#f7f8f4] shadow-kumo-soft transition-colors hover:bg-[#b93520]"
            >
              <span>Reserve a Table</span>
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#4b5263]">
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className="inline-flex items-center gap-2 hover:text-[#1d2b53]"
              >
                <Phone className="h-4 w-4 text-[#6f8a45]" aria-hidden="true" />
                <span className="tabular-nums">{SITE_CONFIG.phone}</span>
              </a>
              <a
                href={SITE_CONFIG.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#1d2b53]"
              >
                <MapPin className="h-4 w-4 text-[#d9432b]" aria-hidden="true" />
                <span>Directions</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
