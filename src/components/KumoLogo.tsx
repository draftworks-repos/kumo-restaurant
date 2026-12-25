import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../data/config';

interface KumoLogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
  onClick?: () => void;
}

export function KumoLogo({ variant = 'dark', compact = false, onClick }: KumoLogoProps) {
  const isLight = variant === 'light';
  const textColor = isLight ? 'text-[#f7f8f4]' : 'text-[#1d2b53]';
  const ringBorder = isLight ? 'border-[#f7deda]/50' : 'border-[#1d2b53]/25';
  const markBg = isLight ? 'bg-[#f7deda]/15 text-[#f7deda]' : 'bg-[#f7deda] text-[#1d2b53]';

  return (
    <Link
      to="/"
      onClick={onClick}
      className={`group inline-flex items-center gap-3 whitespace-nowrap shrink-0 rounded-xl transition-opacity hover:opacity-90 ${textColor}`}
      aria-label="Kumo home"
    >
      <span
        className={`relative flex h-10 w-10 items-center justify-center rounded-full border ${ringBorder} ${markBg} transition-transform duration-300 group-hover:scale-105`}
      >
        <span className="font-display text-lg font-semibold leading-none" aria-hidden="true">
          {SITE_CONFIG.japaneseMark}
        </span>
        <span
          aria-hidden="true"
          className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-[#d9432b] ring-2 ring-[#f7f8f4]"
          style={isLight ? { boxShadow: '0 0 0 2px #1d2b53' } : undefined}
        />
      </span>
      {!compact && (
        <span className="font-display text-2xl font-semibold tracking-[0.06em]">
          {SITE_CONFIG.name}
        </span>
      )}
    </Link>
  );
}
