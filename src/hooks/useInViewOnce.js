import { useEffect, useState } from 'react';

/** True once the element has scrolled into view (used for count-up numbers). */
export default function useInViewOnce(ref, rootMargin = '0px 0px -10% 0px') {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || inView) return undefined;
    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observer.disconnect();
      }
    }, { rootMargin });
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, inView, rootMargin]);

  return inView;
}
