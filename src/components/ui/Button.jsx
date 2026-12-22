import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from '../../lib/router.jsx';

const VARIANTS = {
  primary: 'bg-brand text-ink hover:bg-bone',
  outline: 'border border-white/20 text-bone hover:border-brand hover:text-brand',
  dark: 'bg-ink text-bone hover:bg-coal',
  'outline-dark': 'border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-brand',
};

const SIZES = {
  md: 'min-h-13 px-7 text-[15px]',
  sm: 'min-h-11 px-5 text-sm',
};

/**
 * One button for every case:
 *  - `to`   → internal link (client-side navigation)
 *  - `href` → normal link (web links open in a new tab; tel:/mailto: don't)
 *  - none   → <button>
 * Pass `icon={null}` to hide the arrow. `wrapClassName` styles the animated wrapper (e.g. "w-full").
 */
export default function Button({ to, href, variant = 'primary', size = 'md', icon: Icon = ArrowRight, className = '', wrapClassName = '', children, ...props }) {
  const classes = `group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-semibold tracking-tight transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-60 ${SIZES[size]} ${VARIANTS[variant]} ${className}`;
  const content = (
    <>
      {children}
      {Icon && <Icon aria-hidden="true" className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" />}
    </>
  );

  let element;
  if (to) {
    element = <Link to={to} className={classes} {...props}>{content}</Link>;
  } else if (href) {
    const external = /^https?:/.test(href);
    element = <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} className={classes} {...props}>{content}</a>;
  } else {
    element = <button type="button" className={classes} {...props}>{content}</button>;
  }

  return (
    <motion.span className={`inline-flex ${wrapClassName}`} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.2 }}>
      {element}
    </motion.span>
  );
}
