import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import PlanCard from '../components/cards/PlanCard.jsx';
import Lightbox from '../components/ui/Lightbox.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import { site } from '../config/site.js';
import { media } from '../data/media.js';
import { planGroups, plansIn } from '../data/plans.js';
import usePageMeta from '../hooks/usePageMeta.js';
import { EASE } from '../lib/utils.js';
import CtaBand from '../sections/shared/CtaBand.jsx';

export default function PlansPage() {
  usePageMeta('Plans', `Free workout plans from ${site.brand.fullName}: arms, back, chest, shoulders, legs, core, splits and cardio.`);
  const [group, setGroup] = useState('all');
  const [index, setIndex] = useState(null);
  const items = plansIn(group);

  return (
    <>
      <PageHeader
        crumb="Plans"
        title="Workout Plans"
        intro="Our coaches’ workout plans — pick one, follow the sets and reps, and ask a coach to check your form. Tap any plan to see it full size."
        image={media.headers.plans}
      />

      <section aria-label="Workout plans" className="section-y">
        <div className="container-x">
          <Reveal>
            <div role="group" aria-label="Filter plans" className="flex flex-wrap gap-2">
              {planGroups.map((g) => {
                const selected = g.id === group;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGroup(g.id)}
                    aria-pressed={selected}
                    className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors ${selected ? 'border-brand bg-brand text-ink' : 'border-white/12 text-bone/80 hover:border-brand hover:text-brand'}`}
                  >
                    {g.label}
                    <span className={`rounded-full px-1.5 text-xs ${selected ? 'bg-ink/15' : 'bg-white/8'}`}>{plansIn(g.id).length}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <AnimatePresence mode="wait">
            <motion.div
              key={group}
              className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              {items.map((plan, i) => (
                <PlanCard key={plan.id} plan={plan} index={i} onOpen={() => setIndex(i)} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <CtaBand title="Want a plan built for you?" text="These plans are a great start. For a programme tailored to your goals and schedule, talk to one of our coaches." />
      <Lightbox items={items} index={index} onClose={() => setIndex(null)} onNavigate={setIndex} openFullLabel="Open full size" />
    </>
  );
}
