import type { CategoryId } from '../types/client';

interface SectorIllustrationProps {
  categoryId: CategoryId;
  neighborhood: string;
  variant?: 'card' | 'backdrop' | 'compact';
  className?: string;
}

type VisualFamily = 'maritime' | 'architecture' | 'energy' | 'medical' | 'hospitality' | 'advisory';

function getVisualFamily(categoryId: CategoryId): VisualFamily {
  switch (categoryId) {
    case 'transit':
    case 'import-export':
    case 'auto':
      return 'maritime';
    case 'btp':
    case 'quincaillerie':
    case 'immobilier':
      return 'architecture';
    case 'mines':
      return 'energy';
    case 'clinique':
    case 'pharmacie':
      return 'medical';
    case 'hotel':
    case 'voyage':
    case 'restaurant':
    case 'boutique':
      return 'hospitality';
    case 'conseil':
    case 'ecole':
      return 'advisory';
  }
}

export function SectorIllustration({
  categoryId,
  neighborhood,
  variant = 'card',
  className = '',
}: SectorIllustrationProps) {
  const family = getVisualFamily(categoryId);

  if (variant === 'backdrop') {
    return (
      <svg
        viewBox="0 0 800 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`w-full h-full object-cover pointer-events-none select-none ${className}`}
      >
        <defs>
          <pattern id="vf-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" stroke="white" strokeOpacity="0.08" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="800" height="360" fill="url(#vf-grid)" />
        <circle cx="670" cy="70" r="140" stroke="white" strokeOpacity="0.1" strokeWidth="1.5" />
        <circle cx="670" cy="70" r="92" stroke="white" strokeOpacity="0.14" strokeWidth="1" />
        <path
          d="M 40 310 Q 220 230 420 285 T 760 220"
          stroke="white"
          strokeOpacity="0.14"
          strokeWidth="1.5"
        />
        <path
          d="M 40 335 Q 250 265 440 310 T 760 255"
          stroke="white"
          strokeOpacity="0.08"
          strokeWidth="1"
        />
      </svg>
    );
  }

  return (
    <div
      className={`relative overflow-hidden select-none ${
        variant === 'compact' ? 'h-24' : 'h-36 sm:h-40'
      } ${className}`}
      style={{
        background: `linear-gradient(135deg, rgb(var(--brand-primary-rgb) / 0.14) 0%, rgb(var(--brand-accent-rgb) / 0.16) 100%)`,
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 420 170"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Subtle technical grid */}
        <defs>
          <pattern id={`grid-${categoryId}-${variant}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path
              d="M 28 0 L 0 0 0 28"
              stroke="currentColor"
              strokeOpacity="0.07"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="420" height="170" fill={`url(#grid-${categoryId}-${variant})`} />

        {family === 'maritime' && (
          <>
            {/* Port crane / container & route corridor geometry */}
            <rect
              x="28"
              y="76"
              width="78"
              height="44"
              rx="4"
              stroke="var(--brand-primary)"
              strokeWidth="2"
              fill="rgb(var(--brand-primary-rgb) / 0.12)"
            />
            <path d="M46 76V120M67 76V120M88 76V120" stroke="var(--brand-primary)" strokeOpacity="0.45" strokeWidth="1.5" />
            <rect
              x="116"
              y="56"
              width="78"
              height="64"
              rx="4"
              stroke="var(--brand-accent)"
              strokeWidth="2"
              fill="rgb(var(--brand-accent-rgb) / 0.14)"
            />
            <path d="M136 56V120M156 56V120M176 56V120" stroke="var(--brand-accent)" strokeOpacity="0.5" strokeWidth="1.5" />
            {/* Maritime horizon waves + corridor arc */}
            <path
              d="M 220 96 C 265 44, 325 44, 378 88"
              stroke="var(--brand-primary)"
              strokeWidth="2"
              strokeDasharray="5 4"
            />
            <circle cx="220" cy="96" r="5" fill="var(--brand-accent)" />
            <circle cx="378" cy="88" r="5" fill="var(--brand-primary)" />
            <path
              d="M 16 140 Q 110 128 210 140 T 404 136"
              stroke="var(--brand-primary)"
              strokeOpacity="0.35"
              strokeWidth="1.75"
            />
          </>
        )}

        {family === 'architecture' && (
          <>
            {/* Architectural elevation & structural facade */}
            <rect
              x="44"
              y="48"
              width="92"
              height="96"
              rx="2"
              stroke="var(--brand-primary)"
              strokeWidth="2"
              fill="rgb(var(--brand-primary-rgb) / 0.1)"
            />
            <rect
              x="148"
              y="26"
              width="112"
              height="118"
              rx="2"
              stroke="var(--brand-primary)"
              strokeWidth="2"
              fill="rgb(var(--brand-accent-rgb) / 0.12)"
            />
            <path
              d="M 168 50 H 240 M 168 72 H 240 M 168 94 H 240 M 168 116 H 240"
              stroke="var(--brand-primary)"
              strokeOpacity="0.45"
              strokeWidth="2"
            />
            <path
              d="M 290 144 V 74 L 344 46 L 388 74 V 144"
              stroke="var(--brand-accent)"
              strokeWidth="2"
              fill="rgb(var(--brand-accent-rgb) / 0.1)"
            />
            <line x1="20" y1="144" x2="400" y2="144" stroke="var(--brand-primary)" strokeWidth="2" />
          </>
        )}

        {family === 'energy' && (
          <>
            {/* Industrial truss & solar hybrid matrix */}
            <polygon
              points="40,136 96,42 152,136"
              stroke="var(--brand-accent)"
              strokeWidth="2"
              fill="rgb(var(--brand-accent-rgb) / 0.12)"
            />
            <line x1="62" y1="98" x2="130" y2="98" stroke="var(--brand-accent)" strokeWidth="1.5" />
            <rect
              x="184"
              y="44"
              width="188"
              height="84"
              rx="4"
              stroke="var(--brand-primary)"
              strokeWidth="2"
              fill="rgb(var(--brand-primary-rgb) / 0.14)"
            />
            <path
              d="M 246 44 V 128 M 310 44 V 128 M 184 86 H 372"
              stroke="var(--brand-accent)"
              strokeOpacity="0.55"
              strokeWidth="1.5"
            />
            <circle cx="352" cy="28" r="14" stroke="var(--brand-accent)" strokeWidth="2" />
          </>
        )}

        {family === 'medical' && (
          <>
            {/* Calm clinical cross + pulse trace */}
            <rect
              x="44"
              y="38"
              width="94"
              height="94"
              rx="18"
              stroke="var(--brand-primary)"
              strokeWidth="2"
              fill="rgb(var(--brand-primary-rgb) / 0.1)"
            />
            <path
              d="M 91 60 V 110 M 66 85 H 116"
              stroke="var(--brand-primary)"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              d="M 164 88 H 214 L 232 54 L 252 118 L 272 72 L 290 88 H 384"
              stroke="var(--brand-accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="384" cy="88" r="5" fill="var(--brand-accent)" />
          </>
        )}

        {family === 'hospitality' && (
          <>
            {/* Coastal arch, horizon sun & warm geometric framing */}
            <path
              d="M 52 142 V 82 A 54 54 0 0 1 160 82 V 142"
              stroke="var(--brand-primary)"
              strokeWidth="2.2"
              fill="rgb(var(--brand-primary-rgb) / 0.1)"
            />
            <circle
              cx="274"
              cy="78"
              r="36"
              stroke="var(--brand-accent)"
              strokeWidth="2"
              fill="rgb(var(--brand-accent-rgb) / 0.16)"
            />
            <path
              d="M 200 124 Q 260 106 320 124 T 404 120"
              stroke="var(--brand-primary)"
              strokeOpacity="0.5"
              strokeWidth="2"
            />
            <path
              d="M 24 142 H 396"
              stroke="var(--brand-primary)"
              strokeOpacity="0.35"
              strokeWidth="1.5"
            />
          </>
        )}

        {family === 'advisory' && (
          <>
            {/* Classical columns & precision balance */}
            <rect
              x="46"
              y="42"
              width="120"
              height="92"
              rx="6"
              stroke="var(--brand-primary)"
              strokeWidth="2"
              fill="rgb(var(--brand-primary-rgb) / 0.1)"
            />
            <path
              d="M 74 68 H 138 M 74 88 H 138 M 74 108 H 116"
              stroke="var(--brand-primary)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle
              cx="278"
              cy="88"
              r="42"
              stroke="var(--brand-accent)"
              strokeWidth="2"
              fill="rgb(var(--brand-accent-rgb) / 0.12)"
            />
            <circle cx="278" cy="88" r="18" stroke="var(--brand-primary)" strokeWidth="2" />
            <path d="M 332 48 L 380 48 L 380 128 L 332 128" stroke="var(--brand-primary)" strokeOpacity="0.45" strokeWidth="2" />
          </>
        )}
      </svg>

      {/* Clean unboxed location coordinate watermark label */}
      <div className="absolute bottom-2.5 right-3 text-[11px] font-medium opacity-75 tracking-wide">
        {neighborhood}
      </div>
    </div>
  );
}
