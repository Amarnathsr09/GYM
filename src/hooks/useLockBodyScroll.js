import { useEffect } from 'react';

// Shared counter so overlapping overlays (intro, menu, modal) don't unlock each other.
let locks = 0;
let previousOverflow = '';

export default function useLockBodyScroll(active) {
  useEffect(() => {
    if (!active) return undefined;
    const root = document.documentElement;
    if (locks === 0) {
      previousOverflow = root.style.overflow;
      root.style.overflow = 'hidden';
    }
    locks += 1;
    return () => {
      locks -= 1;
      if (locks === 0) root.style.overflow = previousOverflow;
    };
  }, [active]);
}
