import type { CSSProperties, PointerEvent, ReactNode } from 'react';
import { useCallback } from 'react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  as?: 'article' | 'div' | 'figure';
  reveal?: boolean;
  staggerMs?: number;
  glowColor?: string;
  style?: CSSProperties;
}

export function SpotlightCard({
  children,
  className = '',
  as = 'div',
  reveal = true,
  staggerMs = 0,
  glowColor = 'rgb(var(--brand-accent-rgb) / 0.14)',
  style,
}: SpotlightCardProps) {
  const { ref, isVisible, reducedMotion } = useRevealOnScroll<HTMLDivElement>();

  const updateSpotlight = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (reducedMotion) return;
      const target = event.currentTarget;
      const rect = target.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const x = Math.round(event.clientX - rect.left);
      const y = Math.round(event.clientY - rect.top);
      target.style.setProperty('--spot-x', `${x}px`);
      target.style.setProperty('--spot-y', `${y}px`);
    },
    [reducedMotion]
  );

  const revealClasses =
    reveal && !reducedMotion
      ? `reveal-item ${isVisible ? 'is-revealed' : ''}`
      : '';

  const mergedStyle: CSSProperties = {
    ...style,
    ...(reveal && !reducedMotion && staggerMs > 0
      ? { transitionDelay: `${Math.min(staggerMs, 350)}ms` }
      : {}),
  };

  const sharedProps = {
    ref,
    onPointerMove: updateSpotlight,
    onPointerDown: updateSpotlight,
    className: `group relative overflow-hidden transform-gpu active:scale-[0.97] transition-all duration-200 ${revealClasses} ${className}`,
    style: mergedStyle,
  };

  const content = (
    <>
      {!reducedMotion && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-active:opacity-100"
            style={{
              background: `radial-gradient(320px circle at var(--spot-x, 50%) var(--spot-y, 35%), ${glowColor}, transparent 72%)`,
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] p-[1px] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-active:opacity-100"
            style={{
              background:
                'radial-gradient(220px circle at var(--spot-x, 50%) var(--spot-y, 35%), rgb(var(--metal-rgb) / 0.58), rgb(var(--metal-secondary-rgb) / 0.36) 45%, transparent 75%)',
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            }}
          />
        </>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] luxe-hairline opacity-35 group-hover:opacity-95 transition-opacity duration-300"
      />
      {children}
    </>
  );

  if (as === 'article') {
    return <article {...sharedProps}>{content}</article>;
  }

  if (as === 'figure') {
    return <figure {...sharedProps}>{content}</figure>;
  }

  return <div {...sharedProps}>{content}</div>;
}
