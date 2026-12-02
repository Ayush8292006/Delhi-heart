import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

/**
 * SmartImage — Reusable image component with:
 * - object-fit: cover
 * - lazy loading (unless priority=true)
 * - warm peach blur-up placeholder while loading
 * - graceful warm peach fallback if image fails to load
 */
export default function SmartImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  sizes,
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-peach ${className}`}
    >
      {!failed ? (
        <>
          {/* Warm peach blur-up shimmer before load */}
          {!loaded && (
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-peach animate-pulse"
            />
          )}
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            sizes={sizes}
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className={`w-full h-full object-cover transition-[opacity,transform,filter] duration-700 ease-out ${
              loaded ? 'opacity-100 blur-0 scale-100' : 'opacity-0 blur-md scale-105'
            } ${imgClassName}`}
          />
        </>
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="w-full h-full min-h-[160px] flex flex-col items-center justify-center p-6 text-center bg-peach text-maroon/80"
        >
          <UtensilsCrossed className="w-8 h-8 mb-2 text-fire/80" strokeWidth={1.6} />
          <span className="font-display text-sm font-semibold text-charcoal/80">
            Delhi Heart Cafe
          </span>
          <span className="mt-1 text-xs text-charcoal/60 max-w-[220px] line-clamp-2">
            {alt}
          </span>
        </div>
      )}
    </div>
  );
}
