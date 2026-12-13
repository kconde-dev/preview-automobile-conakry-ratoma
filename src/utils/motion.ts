export interface ParsedAnimatedMetric {
  target: number;
  suffix: string;
  useGrouping: boolean;
}

/**
 * Clamps normalized vertical scroll progress to [0, 1].
 */
export function clampScrollProgress(scrollY: number, scrollableHeight: number): number {
  if (scrollableHeight <= 0 || !Number.isFinite(scrollY) || !Number.isFinite(scrollableHeight)) {
    return 0;
  }
  return Math.max(0, Math.min(1, scrollY / scrollableHeight));
}

/**
 * Parses leading numeric metrics (e.g., "10+ ans", "48h–72h", "3 min", "2 500+")
 * for smooth count-up animation, while returning null for static labels or ratios ("24/7", "Almamya").
 */
export function parseAnimatedMetric(rawValue: string): ParsedAnimatedMetric | null {
  const trimmed = rawValue.trim();
  if (!trimmed || /^\d+\s*\//.test(trimmed)) {
    return null;
  }

  const match = trimmed.match(/^(\d+(?:\s\d{3})*)(.*)$/);
  if (!match) {
    return null;
  }

  const numericPart = match[1];
  const suffix = match[2] ?? '';
  const useGrouping = /\s/.test(numericPart);
  const parsed = Number(numericPart.replace(/\s+/g, ''));

  if (!Number.isFinite(parsed) || parsed <= 0) {
    return null;
  }

  return {
    target: parsed,
    suffix,
    useGrouping,
  };
}

export function formatAnimatedMetric(
  currentInt: number,
  parsed: ParsedAnimatedMetric
): string {
  const formattedNumber = parsed.useGrouping
    ? currentInt.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
    : String(currentInt);
  return `${formattedNumber}${parsed.suffix}`;
}
