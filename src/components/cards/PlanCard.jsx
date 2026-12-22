import { motion } from 'framer-motion';
import { Expand, Play } from 'lucide-react';
import Reveal from '../ui/Reveal.jsx';
import SmartImage from '../ui/SmartImage.jsx';

/** Workout-plan poster card. Shows the whole poster (no cropping); click to open it full size. */
export default function PlanCard({ plan, index = 0, onOpen }) {
  return (
    <Reveal delay={(index % 4) * 0.06} className="h-full">
      <motion.button
        type="button"
        onClick={onOpen}
        aria-label={`View plan full size: ${plan.title}${plan.animated ? ' (animated)' : ''}`}
        aria-haspopup="dialog"
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-graphite text-left transition-colors duration-300 hover:border-brand/40"
      >
        <div className="relative aspect-[1600/2263] w-full overflow-hidden bg-ink">
          <SmartImage src={plan.thumb ?? plan.image} alt="" width="720" height="1019" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
          {plan.animated && (
            <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-brand px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-ink shadow-lg shadow-black/40">
              <Play aria-hidden="true" className="size-3 fill-current" /> Animated
            </span>
          )}
          <span aria-hidden="true" className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-ink/85 text-bone opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
            <Expand className="size-4" />
          </span>
        </div>
        <div className="flex flex-1 flex-col p-3.5 sm:p-5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-brand sm:text-xs">{plan.tag}</p>
          <h3 className="mt-1.5 font-display text-base font-medium uppercase leading-tight sm:text-xl">{plan.title}</h3>
          {plan.description && <p className="mt-1.5 text-[13px] leading-snug text-mute sm:text-sm sm:leading-relaxed">{plan.description}</p>}
          {plan.exercises ? <p className="mt-auto pt-3 text-xs font-medium text-bone/60">{typeof plan.exercises === 'string' ? plan.exercises : `${plan.exercises} exercises`}</p> : null}
        </div>
      </motion.button>
    </Reveal>
  );
}
