interface SectionDividerProps {
  className?: string;
  withOrnament?: boolean;
}

export function SectionDivider({
  className = '',
  withOrnament = true,
}: SectionDividerProps) {
  return (
    <div
      role="separator"
      aria-hidden="true"
      className={`pointer-events-none max-w-6xl mx-auto px-4 sm:px-6 ${className}`}
    >
      <div className="relative flex items-center justify-center gap-3">
        <div className="h-[1px] flex-1 luxe-hairline opacity-75" />
        {withOrnament && (
          <div className="relative flex items-center justify-center shrink-0">
            <span
              className="absolute w-5 h-5 rounded-full blur-sm opacity-45"
              style={{
                background:
                  'radial-gradient(circle, rgb(var(--metal-rgb) / 0.6) 0%, transparent 72%)',
              }}
            />
            <span
              className="relative w-2 h-2 rotate-45 border shadow-xs"
              style={{
                borderColor: 'rgb(var(--metal-rgb) / 0.72)',
                background:
                  'linear-gradient(135deg, rgb(var(--metal-rgb) / 0.45) 0%, rgb(var(--metal-secondary-rgb) / 0.55) 100%)',
              }}
            />
          </div>
        )}
        <div className="h-[1px] flex-1 luxe-hairline opacity-75" />
      </div>
    </div>
  );
}
