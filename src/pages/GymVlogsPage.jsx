import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Clapperboard } from 'lucide-react';
import VlogCard from '../components/cards/VlogCard.jsx';
import Lightbox from '../components/ui/Lightbox.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import { site } from '../config/site.js';
import { media } from '../data/media.js';
import { vlogCategories, vlogsIn } from '../data/vlogs.js';
import usePageMeta from '../hooks/usePageMeta.js';
import { EASE } from '../lib/utils.js';
import CtaBand from '../sections/shared/CtaBand.jsx';

export default function GymVlogsPage() {
  usePageMeta('Gym Vlogs', `Videos from inside ${site.brand.fullName}: equipment, our gym family and workouts.`);
  const [active, setActive] = useState(vlogCategories[0].id);
  const [index, setIndex] = useState(null);
  const tabRefs = useRef({});
  const category = vlogCategories.find((c) => c.id === active);
  const items = vlogsIn(active);

  // Arrow keys move between tabs (WAI-ARIA tabs pattern)
  const onTabKey = (event) => {
    const i = vlogCategories.findIndex((c) => c.id === active);
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = vlogCategories[(i + step + vlogCategories.length) % vlogCategories.length];
    setActive(next.id);
    tabRefs.current[next.id]?.focus();
  };

  return (
    <>
      <PageHeader crumb="Gym Vlogs" title="Gym Vlogs" intro="Step inside A Square CrossFit Gym — our equipment, our gym family and real workouts, straight from the floor." image={media.headers.gymVlogs} />

      <section aria-label="Gym vlogs" className="section-y">
        <div className="container-x">
          <Reveal>
            <div role="tablist" aria-label="Video categories" className="flex flex-wrap gap-2" onKeyDown={onTabKey}>
              {vlogCategories.map((c) => {
                const selected = c.id === active;
                const count = vlogsIn(c.id).length;
                return (
                  <button
                    key={c.id}
                    ref={(el) => { tabRefs.current[c.id] = el; }}
                    id={`tab-${c.id}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`panel-${c.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(c.id)}
                    className={`inline-flex min-h-12 items-center gap-2.5 rounded-full border px-5 font-display text-lg uppercase tracking-wide transition-colors ${selected ? 'border-brand bg-brand text-ink' : 'border-white/12 text-bone/80 hover:border-brand hover:text-brand'}`}
                  >
                    {c.label}
                    <span className={`rounded-full px-2 py-0.5 font-sans text-xs font-semibold ${selected ? 'bg-ink/15' : 'bg-white/8'}`}>{count}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              id={`panel-${active}`}
              role="tabpanel"
              aria-labelledby={`tab-${active}`}
              className="mt-10"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <h2 className="font-display text-3xl font-semibold uppercase sm:text-4xl">{category.title}</h2>
              <p className="mt-2 max-w-2xl text-mute">{category.description}</p>

              {items.length ? (
                <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
                  {items.map((vlog, i) => (
                    <VlogCard key={vlog.id} vlog={vlog} onOpen={() => setIndex(i)} />
                  ))}
                </div>
              ) : (
                <div className="mt-8 flex flex-col items-center rounded-3xl border border-dashed border-white/15 bg-graphite px-6 py-16 text-center">
                  <span className="grid size-14 place-items-center rounded-2xl bg-brand/12 text-brand"><Clapperboard aria-hidden="true" className="size-7" /></span>
                  <p className="mt-5 font-display text-2xl uppercase">Coming soon</p>
                  <p className="mt-2 max-w-md text-mute">{category.emptyText}</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <CtaBand title="See it for yourself." text="Come and train with us — call or WhatsApp to book a visit and a coach will show you around." />
      <Lightbox items={items} index={index} onClose={() => setIndex(null)} onNavigate={setIndex} />
    </>
  );
}
