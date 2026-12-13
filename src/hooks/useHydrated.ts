import { useEffect, useState } from 'react';

/**
 * Tracks client-side mount/hydration so sections can safely render exact-geometry
 * skeleton placeholders during initial hydration or dynamic transitions without layout shift.
 */
export function useHydrated(): boolean {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  return hydrated;
}
