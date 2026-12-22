import { useState } from 'react';
import ServiceCard from '../../components/cards/ServiceCard.jsx';
import Button from '../../components/ui/Button.jsx';
import Reveal from '../../components/ui/Reveal.jsx';
import SectionHeading from '../../components/ui/SectionHeading.jsx';
import { services } from '../../data/services.js';
import ServiceModal from '../services/ServiceModal.jsx';

// The Home page shows the first four services; the Services page shows them all.
const HOME_COUNT = 4;

export default function FeaturedServices() {
  const [active, setActive] = useState(null);

  return (
    <section aria-labelledby="featured-services" className="section-y">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading id="featured-services" eyebrow="What we offer" title="Coaching for every goal" intro="Whether you want to lift, get stronger, lose weight or simply move better, there’s a programme — and a coach — for you." />
          <Reveal className="shrink-0">
            <Button to="/services" variant="outline">View all services</Button>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {services.slice(0, HOME_COUNT).map((service, i) => (
            <ServiceCard key={service.slug} service={service} index={i} onLearnMore={setActive} />
          ))}
        </div>
      </div>
      <ServiceModal service={active} onClose={() => setActive(null)} />
    </section>
  );
}
