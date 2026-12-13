import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/useRevealOnScroll';
import { clampScrollProgress } from '../utils/motion';

export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      const doc = document.documentElement;
      const scrollable = Math.max(0, doc.scrollHeight - window.innerHeight);
      setProgress(clampScrollProgress(window.scrollY, scrollable));
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  return (
    <div
      className="fixed top-0 inset-x-0 z-50 h-[3px] pointer-events-none bg-transparent"
      role="progressbar"
      aria-label="Progression de lecture"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress * 100)}
    >
      <div
        className={`h-full w-full will-change-transform ${
          reducedMotion ? '' : 'transition-transform duration-75 ease-out'
        }`}
        style={{
          transform: `scaleX(${progress})`,
          transformOrigin: 'left center',
          background:
            'linear-gradient(90deg, var(--brand-primary) 0%, var(--brand-accent) 58%, #E7C873 88%, #FFFFFF 100%)',
          boxShadow: '0 0 12px rgb(var(--brand-accent-rgb) / 0.65)',
        }}
      />
    </div>
  );
}
