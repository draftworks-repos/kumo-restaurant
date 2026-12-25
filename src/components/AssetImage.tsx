import { useState } from 'react';
import { ASSETS, type AssetKey } from '../data/assets';

interface AssetImageProps {
  assetKey: AssetKey;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  rounded?: string;
  onErrorFallbackLabel?: string;
}

export function AssetImage({
  assetKey,
  alt,
  className = '',
  imgClassName = 'h-full w-full object-cover',
  loading = 'lazy',
  rounded = 'rounded-2xl',
  onErrorFallbackLabel,
}: AssetImageProps) {
  const src = ASSETS[assetKey];
  const isMissing = !src || src === 'MISSING';
  const [failed, setFailed] = useState(false);

  if (isMissing || failed) {
    const label = onErrorFallbackLabel ?? assetKey;
    return (
      <div
        role="img"
        aria-label={`${alt} (image unavailable: ${label})`}
        data-asset-placeholder={assetKey}
        className={`relative flex flex-col items-center justify-center overflow-hidden border border-[#1d2b53]/12 bg-[#f7deda] p-6 text-center pattern-seigaiha-sakura ${rounded} ${className}`}
      >
        <svg
          width="44"
          height="44"
          viewBox="0 0 44 44"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#1d2b53]/55"
        >
          <circle cx="22" cy="22" r="18" stroke="currentColor" strokeWidth="1.25" />
          <path
            d="M11 26c3-3 6-3 9 0s6 3 9 0 3-2 4-1"
            stroke="#d9432b"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="22" cy="15" r="3" fill="#6f8a45" fillOpacity="0.45" />
        </svg>
        <span className="font-display text-base font-semibold tracking-wide text-[#1d2b53]">
          {label}
        </span>
        <span className="mt-1 text-xs text-[#1d2b53]/70">
          {isMissing ? 'Image coming soon' : 'Image unavailable'}
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#f7deda]/60 ${rounded} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={imgClassName}
      />
    </div>
  );
}
