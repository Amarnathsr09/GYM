import { motion } from 'framer-motion';
import { ClipboardList, Clapperboard, PenLine } from 'lucide-react';
import Button from '../../components/ui/Button.jsx';
import Reveal from '../../components/ui/Reveal.jsx';
import { upcomingTopics } from '../../data/blog.js';
import { EASE } from '../../lib/utils.js';

/** Shown on the Blog page until `blogLive` (src/data/blog.js) is switched on. */
export default function BlogComingSoon() {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
      <Reveal>
        <p className="inline-flex items-center gap-2.5 rounded-full border border-brand/40 bg-brand/10 px-4 py-2 text-sm font-semibold text-brand">
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex size-2.5 rounded-full bg-brand" />
          </span>
          Coming soon
        </p>
        <h2 className="mt-6 font-display text-[clamp(2.4rem,5vw,4rem)] font-semibold uppercase leading-[0.95]">
          Articles are <span className="text-brand">on the way</span>
        </h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-mute">
          Our coaches are writing their first articles — practical, no-nonsense advice you can use on the gym floor and at home. Check back soon.
        </p>

        <h3 className="mt-9 text-sm font-semibold uppercase tracking-wider text-bone/60">What we’ll cover</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {upcomingTopics.map((topic) => (
            <li key={topic} className="rounded-full border border-white/12 px-4 py-2 text-sm text-bone/85">{topic}</li>
          ))}
        </ul>

        <p className="mt-9 text-bone/80">Until then, try a workout plan or look around the gym.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button to="/plans" icon={ClipboardList}>See workout plans</Button>
          <Button to="/gym-vlogs" variant="outline" icon={Clapperboard}>Watch gym vlogs</Button>
        </div>
      </Reveal>

      {/* Placeholder "articles in the works" stack */}
      <div aria-hidden="true" className="relative mx-auto w-full max-w-md pb-10 lg:max-w-lg">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className={`rounded-2xl border border-white/10 bg-graphite p-4 shadow-2xl shadow-black/40 ${i === 0 ? 'relative' : 'absolute inset-x-0 top-0'}`}
            style={{ zIndex: 3 - i, transformOrigin: 'bottom center' }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: i === 0 ? 1 : 0.6 - i * 0.2, y: i * 16, scale: 1 - i * 0.06 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.15 + i * 0.1, ease: EASE }}
          >
            <div className="relative grid aspect-[16/10] place-items-center overflow-hidden rounded-xl bg-[repeating-linear-gradient(135deg,#1c1c1c_0_14px,#202020_14px_28px)]">
              {i === 0 && (
                <span className="grid size-16 place-items-center rounded-2xl bg-brand text-ink">
                  <PenLine className="size-7" />
                </span>
              )}
            </div>
            <div className="mt-5 h-3 w-24 rounded-full bg-brand/40" />
            <div className="mt-4 h-4 w-11/12 rounded-full bg-white/12" />
            <div className="mt-2.5 h-4 w-3/4 rounded-full bg-white/12" />
            <div className="mt-5 flex items-center gap-3">
              <div className="size-8 rounded-full bg-white/10" />
              <div className="h-3 w-28 rounded-full bg-white/8" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
