import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  isSample?: boolean;
  className?: string;
}

export function StarRating({ rating, isSample = true, className = '' }: StarRatingProps) {
  const fullStars = Math.round(rating);

  return (
    <div
      className={`inline-flex items-center gap-1.5 ${className}`}
      aria-label={`Rated ${rating.toFixed(1)} out of 5${isSample ? ' (sample rating)' : ''}`}
    >
      <div className="flex items-center gap-0.5 text-[#d9432b]" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, idx) => (
          <Star
            key={idx}
            className="h-3.5 w-3.5"
            fill={idx < fullStars ? '#d9432b' : 'transparent'}
            strokeWidth={1.75}
          />
        ))}
      </div>
      <span className="text-xs font-semibold tabular-nums text-[#1d2b53]">
        {rating.toFixed(1)}
      </span>
      {isSample && (
        <span className="text-xs text-[#4b5263]">· sample</span>
      )}
    </div>
  );
}
