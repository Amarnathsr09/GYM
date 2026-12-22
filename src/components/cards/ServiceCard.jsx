import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '../ui/Reveal.jsx';
import SmartImage from '../ui/SmartImage.jsx';

/** Service card: image, icon, title, description and "Learn more" (opens the detail modal). */
export default function ServiceCard({ service, index = 0, onLearnMore }) {
  const Icon = service.icon;
  return (
    <Reveal delay={(index % 4) * 0.08} className="h-full">
      <motion.article
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-graphite transition-colors duration-300 hover:border-brand/40"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <SmartImage src={service.image} alt={`${service.title} at the gym`} width="1200" height="900" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <span className="absolute left-4 top-4 grid size-11 place-items-center rounded-xl bg-ink/80 text-brand backdrop-blur">
            <Icon aria-hidden="true" className="size-5" />
          </span>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-2xl font-medium uppercase leading-tight">{service.title}</h3>
          <p className="mt-3 flex-1 leading-relaxed text-mute">{service.summary}</p>
          <button
            type="button"
            onClick={() => onLearnMore(service)}
            aria-label={`Learn more about ${service.title}`}
            aria-haspopup="dialog"
            className="mt-6 inline-flex min-h-11 items-center gap-2 self-start font-semibold text-brand transition-colors hover:text-bone"
          >
            Learn more
            <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </div>
      </motion.article>
    </Reveal>
  );
}
