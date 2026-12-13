import { useEffect, useRef, useState } from 'react';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    setReduced(mediaQuery.matches);
    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

interface UseRevealOptions {
  rootMargin?: string;
  threshold?: number;
}

/**
 * Lightweight IntersectionObserver reveal hook with reduced-motion bypass,
 * instant above/in-viewport checks, and scroll/hashchange synchronization so
 * every section animates smoothly when scrolled into view and never stays hidden.
 */
export function useRevealOnScroll<T extends HTMLElement = HTMLDivElement>(
  options: UseRevealOptions = {}
) {
  const { rootMargin = '0px 0px -32px 0px', threshold = 0.05 } = options;
  const reducedMotion = usePrefersReducedMotion();
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setIsVisible(true);
      return;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const isReachedInViewport = () => {
      const rect = node.getBoundingClientRect();
      return rect.top <= window.innerHeight - 16;
    };

    if (isReachedInViewport()) {
      setIsVisible(true);
      return;
    }

    let revealed = false;
    let observer: IntersectionObserver | null = null;

    const cleanup = () => {
      observer?.disconnect();
      window.removeEventListener('scroll', onViewportChange);
      window.removeEventListener('resize', onViewportChange);
      window.removeEventListener('hashchange', onViewportChange);
    };

    const triggerReveal = () => {
      if (revealed) return;
      revealed = true;
      setIsVisible(true);
      cleanup();
    };

    const onViewportChange = () => {
      if (isReachedInViewport()) {
        triggerReveal();
      }
    };

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight - 16) {
            triggerReveal();
            break;
          }
        }
      },
      { rootMargin, threshold }
    );

    observer.observe(node);
    window.addEventListener('scroll', onViewportChange, { passive: true });
    window.addEventListener('resize', onViewportChange, { passive: true });
    window.addEventListener('hashchange', onViewportChange);

    return cleanup;
  }, [reducedMotion, rootMargin, threshold]);

  return { ref, isVisible, reducedMotion };
}
