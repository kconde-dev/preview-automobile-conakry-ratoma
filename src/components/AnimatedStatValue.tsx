import { useEffect, useMemo, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/useRevealOnScroll';
import { formatAnimatedMetric, parseAnimatedMetric } from '../utils/motion';

interface AnimatedStatValueProps {
  value: string;
  className?: string;
}

export function AnimatedStatValue({ value, className = '' }: AnimatedStatValueProps) {
  const parsed = useMemo(() => parseAnimatedMetric(value), [value]);
  const reducedMotion = usePrefersReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const [hasTriggered, setHasTriggered] = useState<boolean>(() => reducedMotion || !parsed);
  const [displayText, setDisplayText] = useState<string>(value);

  useEffect(() => {
    setDisplayText(value);
    setHasTriggered(reducedMotion || !parsed);
  }, [value, reducedMotion, parsed]);

  useEffect(() => {
    if (!parsed || reducedMotion || hasTriggered) return;

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setHasTriggered(true);
      return;
    }

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight + 40 && rect.bottom > 0) {
      setHasTriggered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setHasTriggered(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: '60px 0px -16px 0px', threshold: 0.1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [parsed, reducedMotion, hasTriggered]);

  useEffect(() => {
    if (!parsed || reducedMotion || !hasTriggered) {
      setDisplayText(value);
      return;
    }

    const durationMs = 760;
    const startVal = Math.max(1, Math.floor(parsed.target * 0.25));
    let startTime: number | null = null;
    let rafId = 0;

    const tick = (now: number) => {
      if (startTime === null) {
        startTime = now;
      }
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      const currentInt = Math.round(startVal + (parsed.target - startVal) * eased);

      if (t >= 1) {
        setDisplayText(value);
        return;
      }

      setDisplayText(formatAnimatedMetric(currentInt, parsed));
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [parsed, reducedMotion, hasTriggered, value]);

  return (
    <span ref={ref} className={className}>
      {displayText}
    </span>
  );
}
