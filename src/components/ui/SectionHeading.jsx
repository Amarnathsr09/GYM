import { motion } from 'framer-motion';
import { EASE, VIEWPORT, fadeUp } from '../../lib/utils.js';

/** Eyebrow + large condensed heading + animated yellow "light strip" + optional intro. */
export default function SectionHeading({ eyebrow, title, intro, align = 'left', as: Tag = 'h2', id, className = '' }) {
  const centered = align === 'center';
  return (
    <div className={`max-w-3xl ${centered ? 'mx-auto text-center' : ''} ${className}`}>
      {eyebrow && (
        <motion.p {...fadeUp(0, 14)} className="mb-4 inline-flex items-center gap-2.5 text-sm font-medium text-brand">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
          {eyebrow}
        </motion.p>
      )}
      <motion.div {...fadeUp(0.05)}>
        <Tag id={id} className="font-display text-[clamp(2.25rem,5vw,4rem)] font-semibold uppercase leading-[0.98]">
          {title}
        </Tag>
      </motion.div>
      <motion.span
        aria-hidden="true"
        className={`mt-6 block h-[3px] w-16 rounded-full bg-brand ${centered ? 'mx-auto origin-center' : 'origin-left'}`}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
      />
      {intro && (
        <motion.p {...fadeUp(0.1)} className={`mt-6 text-lg leading-relaxed text-mute ${centered ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`}>
          {intro}
        </motion.p>
      )}
    </div>
  );
}
