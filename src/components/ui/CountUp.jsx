import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import useInViewOnce from '../../hooks/useInViewOnce.js';

/** Animated number that counts up once visible. Screen readers get the final value. */
export default function CountUp({ value, suffix = '', start = true, duration = 1.8, className = '' }) {
  const ref = useRef(null);
  const inView = useInViewOnce(ref, '0px');
  const reduceMotion = useReducedMotion();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!start || !inView) return undefined;
    if (reduceMotion) {
      setCurrent(value);
      return undefined;
    }
    let frame;
    let startTime;
    const step = (time) => {
      startTime ??= time;
      const progress = Math.min(1, (time - startTime) / (duration * 1000));
      setCurrent(Math.round(value * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [start, inView, value, duration, reduceMotion]);

  const format = (n) => n.toLocaleString('en-IN');
  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">
        {format(current)}
        {suffix && <span className="text-brand">{suffix}</span>}
      </span>
      <span className="sr-only">{`${format(value)}${suffix}`}</span>
    </span>
  );
}
