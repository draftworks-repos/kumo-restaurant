import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Camera, Globe, MessageCircle, Share2 } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../data/config';
import { KumoLogo } from './KumoLogo';

const SOCIAL_ICONS = {
  camera: Camera,
  globe: Globe,
  message: MessageCircle,
  share: Share2,
};

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#1d2b53] text-[#f7f8f4] pattern-seigaiha-indigo">
      <div className="relative z-10 mx-auto max-w-[1280px] px-6 pb-10 pt-16 md:px-12 md:pt-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="space-y-5">
            <KumoLogo variant="light" />
            <p className="max-w-xs text-sm leading-relaxed text-[#f7f8f4]/80">
              {SITE_CONFIG.tagline}
            </p>
            <div className="flex items-center gap-3 pt-1">
              {SITE_CONFIG.socialLinks.map((social) => {
                const Icon = SOCIAL_ICONS[social.icon];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#f7deda]/25 bg-[#f7f8f4]/5 text-[#f7deda] transition-colors hover:border-[#d9432b] hover:bg-[#d9432b] hover:text-[#f7f8f4]"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h2 className="font-display text-lg font-semibold text-[#f7deda]">Explore</h2>
            <ul className="mt-5 space-y-3 text-sm text-[#f7f8f4]/82">
              <li>
                <Link to="/" className="transition-colors hover:text-[#f7deda]">
                  Home
                </Link>
              </li>
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="transition-colors hover:text-[#f7deda]">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/reserve" className="transition-colors hover:text-[#f7deda]">
                  Reserve a Table
                </Link>
              </li>
            </ul>
          </div>

          {/* Dining & Events */}
          <div>
            <h2 className="font-display text-lg font-semibold text-[#f7deda]">Dining &amp; Events</h2>
            <ul className="mt-5 space-y-3 text-sm text-[#f7f8f4]/82">
              <li>
                <Link to="/events#private-dining" className="transition-colors hover:text-[#f7deda]">
                  Private Suite Gatherings
                </Link>
              </li>
              <li>
                <Link to="/events#omakase-counter" className="transition-colors hover:text-[#f7deda]">
                  Chef’s Counter Evenings
                </Link>
              </li>
              <li>
                <Link to="/events#corporate-hosting" className="transition-colors hover:text-[#f7deda]">
                  Executive Lunches
                </Link>
              </li>
              <li>
                <Link to="/events#celebrations" className="transition-colors hover:text-[#f7deda]">
                  Anniversaries &amp; Birthdays
                </Link>
              </li>
              <li>
                <Link to="/specialities" className="transition-colors hover:text-[#f7deda]">
                  Seasonal Omakase
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="space-y-5">
            <h2 className="font-display text-lg font-semibold text-[#f7deda]">Visit &amp; Contact</h2>
            <div className="space-y-3 text-sm text-[#f7f8f4]/82">
              <a
                href={SITE_CONFIG.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 transition-colors hover:text-[#f7deda]"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#f7deda]" aria-hidden="true" />
                <span>
                  {SITE_CONFIG.address}, {SITE_CONFIG.cityLine}
                </span>
              </a>
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className="flex items-center gap-2.5 tabular-nums transition-colors hover:text-[#f7deda]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#f7deda]" aria-hidden="true" />
                <span>{SITE_CONFIG.phone}</span>
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-2.5 transition-colors hover:text-[#f7deda]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#f7deda]" aria-hidden="true" />
                <span className="break-all">{SITE_CONFIG.email}</span>
              </a>
            </div>
            <div className="border-t border-[#f7f8f4]/15 pt-4">
              <p className="font-display text-sm font-semibold text-[#f7deda]">Opening Hours</p>
              <ul className="mt-2 space-y-1.5 text-xs text-[#f7f8f4]/78">
                {SITE_CONFIG.hours.map((slot) => (
                  <li key={slot.label}>
                    <span className="font-semibold text-[#f7f8f4]/95">{slot.label}:</span>{' '}
                    <span className="tabular-nums">{slot.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom legal bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#f7f8f4]/15 pt-6 text-xs text-[#f7f8f4]/75 sm:flex-row sm:items-center">
          <p>© {SITE_CONFIG.year} {SITE_CONFIG.name} Sushi Restaurant. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="transition-colors hover:text-[#f7deda]">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-[#f7deda]">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>

      {/* Giant faded KUMO wordmark requested in footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden px-4 pb-2 text-center leading-none"
      >
        <span className="block font-display text-[clamp(5.2rem,20vw,18rem)] font-bold tracking-[0.14em] text-[#f7deda]/[0.07]">
          KUMO
        </span>
      </div>
    </footer>
  );
}
