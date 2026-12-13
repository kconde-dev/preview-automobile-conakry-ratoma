import { useEffect, useRef, useState } from 'react';
import type { CategoryId } from '../types/client';
import { SectorIllustration } from './SectorIllustration';

interface SmartImageProps {
  src?: string;
  alt: string;
  categoryId: CategoryId;
  neighborhood?: string;
  aspectClass?: string;
  priority?: boolean;
  fill?: boolean;
  className?: string;
  imgClassName?: string;
}

export function SmartImage({
  src,
  alt,
  categoryId,
  neighborhood = 'Conakry',
  aspectClass = 'aspect-[16/10]',
  priority = false,
  fill = false,
  className = '',
  imgClassName = '',
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setHasError(false);
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setIsLoaded(true);
    } else {
      setIsLoaded(false);
    }
  }, [src]);

  const showFallback = !src || !src.trim() || hasError;

  const containerClasses = fill
    ? `relative w-full h-full overflow-hidden ${className}`
    : `relative w-full overflow-hidden ${aspectClass} ${className}`;

  if (showFallback) {
    return (
      <div
        className={`${containerClasses} flex items-center justify-center`}
        style={{
          background:
            'linear-gradient(135deg, rgb(var(--brand-primary-rgb) / 0.14) 0%, rgb(var(--brand-accent-rgb) / 0.12) 100%)',
        }}
        role="img"
        aria-label={alt}
      >
        <SectorIllustration
          categoryId={categoryId}
          neighborhood={neighborhood}
          variant={fill ? 'backdrop' : 'compact'}
        />
      </div>
    );
  }

  return (
    <div
      className={`${containerClasses} bg-zinc-200/60 dark:bg-zinc-800/60`}
    >
      {!isLoaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 luxe-skeleton pointer-events-none"
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding={priority ? 'sync' : 'async'}
        sizes="(max-width: 768px) 100vw, 50vw"
        draggable={false}
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
    </div>
  );
}
