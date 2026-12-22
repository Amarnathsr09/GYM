import { useState } from 'react';
import ServiceCard from '../components/cards/ServiceCard.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import { media } from '../data/media.js';
import { services } from '../data/services.js';
import usePageMeta from '../hooks/usePageMeta.js';
import ProcessSteps from '../sections/services/ProcessSteps.jsx';
import ServiceModal from '../sections/services/ServiceModal.jsx';
import CtaBand from '../sections/shared/CtaBand.jsx';

export default function ServicesPage() {
  usePageMeta('Services', 'Weight lifting, personal training, strength, weight loss, fitness, mobility, functional and HIIT training in Coimbatore.');
  const [active, setActive] = useState(null);

  return (
    <>
      <PageHeader crumb="Services" title="Programmes that work" intro="Eight ways to train, one standard of coaching. Find the programme that fits your goal — we’ll tailor the details to you." image={media.headers.services} />
      <section aria-labelledby="all-services" className="section-y">
        <div className="container-x">
          <SectionHeading id="all-services" eyebrow="Our services" title="Choose your path" intro="Not sure which is right for you? Open any service to see what’s included, or book a free consultation and we’ll recommend one." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {services.map((service, i) => (
              <ServiceCard key={service.slug} service={service} index={i} onLearnMore={setActive} />
            ))}
          </div>
        </div>
      </section>
      <ProcessSteps />
      <CtaBand />
      <ServiceModal service={active} onClose={() => setActive(null)} />
    </>
  );
}
