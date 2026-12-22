import { motion } from 'framer-motion';
import { fadeUp } from '../../lib/utils.js';

/** Fades and lifts its children into view once, as the visitor scrolls. */
export default function Reveal({ as = 'div', delay = 0, y = 28, className = '', children, ...rest }) {
  const Component = motion[as];
  return (
    <Component {...fadeUp(delay, y)} className={className} {...rest}>
      {children}
    </Component>
  );
}
