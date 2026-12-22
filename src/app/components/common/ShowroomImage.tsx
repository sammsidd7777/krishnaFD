import { useEffect, useState, type ImgHTMLAttributes } from 'react';
import { getOptimizedImageSources } from '../../../data/demoAssets';

export interface ShowroomImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  fallbackSrc?: string;
  alt: string;
  isDemo?: boolean;
  showDemoBadge?: boolean;
  wrapperClassName?: string;
  priority?: boolean;
  sizes?: string;
}

const DEFAULT_FALLBACK = '/demoImg/hero-luxury-living.jpg';

/**
 * Optimized showroom image renderer with:
 * - Guaranteed immediate visibility (no stuck opacity-0 blank backgrounds on cached/lazy images)
 * - Automatic <picture> AVIF + responsive WebP srcset for optimized /demoImg/* assets
 * - Multi-step fallback chain: src -> fallbackSrc -> DEFAULT_FALLBACK
 * - Optional honest "Demo Visual" micro-badge for illustrative imagery
 */
export function ShowroomImage({
  src,
  fallbackSrc = DEFAULT_FALLBACK,
  alt,
  isDemo = false,
  showDemoBadge = false,
  className = '',
  wrapperClassName = '',
  priority = false,
  sizes = '(max-width: 640px) 92vw, (max-width: 1024px) 50vw, 33vw',
  onError,
  ...rest
}: ShowroomImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src || fallbackSrc || DEFAULT_FALLBACK);
  const [fallbackStep, setFallbackStep] = useState(0);
  const [disablePicture, setDisablePicture] = useState(false);

  useEffect(() => {
    setCurrentSrc(src || fallbackSrc || DEFAULT_FALLBACK);
    setFallbackStep(0);
    setDisablePicture(false);
  }, [src, fallbackSrc]);

  const handleError: React.ReactEventHandler<HTMLImageElement> = (e) => {
    if (!disablePicture) {
      setDisablePicture(true);
    }
    if (fallbackStep === 0 && fallbackSrc && currentSrc !== fallbackSrc) {
      setFallbackStep(1);
      setCurrentSrc(fallbackSrc);
      return;
    }
    if (fallbackStep < 2 && currentSrc !== DEFAULT_FALLBACK) {
      setFallbackStep(2);
      setCurrentSrc(DEFAULT_FALLBACK);
      return;
    }
    onError?.(e);
  };

  const optimized = !disablePicture ? getOptimizedImageSources(currentSrc) : null;

  const imgEl = (
    <img
      src={currentSrc}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : undefined}
      onError={handleError}
      className={className}
      {...rest}
    />
  );

  const renderedMedia = optimized ? (
    <picture className="contents">
      {optimized.avifSrc && <source srcSet={optimized.avifSrc} type="image/avif" />}
      {optimized.webpSrcSet && (
        <source srcSet={optimized.webpSrcSet} type="image/webp" sizes={sizes} />
      )}
      {imgEl}
    </picture>
  ) : (
    imgEl
  );

  if (!showDemoBadge || !isDemo) {
    return renderedMedia;
  }

  return (
    <div className={`relative overflow-hidden bg-[#35251C] ${wrapperClassName}`}>
      {renderedMedia}
      <span
        title="Illustrative demo visual — not a completed Krishna Enterprises project"
        className="pointer-events-none absolute bottom-3 left-3 z-10 bg-[#17130F]/78 border border-[#D6AD62]/40 backdrop-blur-xs px-2.5 py-1 text-[8px] font-medium uppercase tracking-[0.22em] text-[#D8C5A5]"
      >
        Demo Visual
      </span>
    </div>
  );
}
