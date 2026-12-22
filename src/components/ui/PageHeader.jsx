import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Link } from '../../lib/router.jsx';
import { EASE } from '../../lib/utils.js';
import SmartImage from './SmartImage.jsx';

/** Banner at the top of inner pages: background image, breadcrumb, title and intro. */
export default function PageHeader({ title, intro, image, crumb, eyebrow }) {
  const show = (delay) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE } });

  return (
    <section className="relative isolate flex min-h-[56svh] items-end overflow-hidden pb-14 pt-36 md:min-h-[60svh] md:pb-20 md:pt-44">
      <motion.div className="absolute inset-0 -z-20" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 1.8, ease: EASE }}>
        <SmartImage src={image} alt="" priority className="h-full w-full object-cover" />
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/75 to-ink/35" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-ink/80 to-transparent" />

      <div className="container-x">
        <motion.nav {...show(0.05)} aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm text-mute">
            <li><Link to="/" className="transition-colors hover:text-brand">Home</Link></li>
            <li aria-hidden="true"><ChevronRight className="size-3.5" /></li>
            <li aria-current="page" className="text-bone">{crumb}</li>
          </ol>
        </motion.nav>
        {eyebrow && <motion.p {...show(0.1)} className="mt-8 text-sm font-medium text-brand">{eyebrow}</motion.p>}
        <motion.h1 {...show(0.15)} className="mt-4 max-w-4xl font-display text-[clamp(2.75rem,8vw,6.5rem)] font-semibold uppercase leading-[0.92]">
          {title}
        </motion.h1>
        {intro && <motion.p {...show(0.25)} className="mt-6 max-w-2xl text-lg leading-relaxed text-bone/75">{intro}</motion.p>}
      </div>
    </section>
  );
}
