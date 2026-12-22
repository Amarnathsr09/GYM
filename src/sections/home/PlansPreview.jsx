import { useState } from 'react';
import PlanCard from '../../components/cards/PlanCard.jsx';
import Button from '../../components/ui/Button.jsx';
import Lightbox from '../../components/ui/Lightbox.jsx';
import Reveal from '../../components/ui/Reveal.jsx';
import SectionHeading from '../../components/ui/SectionHeading.jsx';
import { plans } from '../../data/plans.js';

// Which plans appear on the Home page (ids from src/data/plans.js)
const HOME_PLANS = ['push-pull-legs-split', 'full-body-split', 'chest-destroyer', 'killer-leg-day'];

export default function PlansPreview() {
  const [index, setIndex] = useState(null);
  const items = HOME_PLANS.map((id) => plans.find((p) => p.id === id)).filter(Boolean);

  return (
    <section aria-labelledby="plans-preview" className="section-y border-t border-white/8">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading id="plans-preview" eyebrow="Free workout plans" title="Plans from our coaches" intro="Splits, muscle-group days and home workouts — tap a plan to see it full size." />
          <Reveal className="shrink-0">
            <Button to="/plans" variant="outline">See all {plans.length} plans</Button>
          </Reveal>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {items.map((plan, i) => (
            <PlanCard key={plan.id} plan={plan} index={i} onOpen={() => setIndex(i)} />
          ))}
        </div>
      </div>
      <Lightbox items={items} index={index} onClose={() => setIndex(null)} onNavigate={setIndex} openFullLabel="Open full size" />
    </section>
  );
}
