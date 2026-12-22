import { useState } from 'react';
import VlogCard from '../../components/cards/VlogCard.jsx';
import Button from '../../components/ui/Button.jsx';
import Lightbox from '../../components/ui/Lightbox.jsx';
import Reveal from '../../components/ui/Reveal.jsx';
import SectionHeading from '../../components/ui/SectionHeading.jsx';
import { vlogs } from '../../data/vlogs.js';

/** Home page teaser: the first four vlogs (preview on hover), linking to the Gym Vlogs page. */
export default function VlogsPreview() {
  const [index, setIndex] = useState(null);
  const items = vlogs.slice(0, 4);

  return (
    <section aria-labelledby="vlogs-preview" className="section-y bg-graphite">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading id="vlogs-preview" eyebrow="Gym vlogs" title="Inside the gym" />
          <Reveal className="shrink-0">
            <Button to="/gym-vlogs" variant="outline">Watch all vlogs</Button>
          </Reveal>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {items.map((vlog, i) => (
            <Reveal key={vlog.id} delay={i * 0.08}>
              <VlogCard vlog={vlog} autoplay={false} onOpen={() => setIndex(i)} />
            </Reveal>
          ))}
        </div>
      </div>
      <Lightbox items={items} index={index} onClose={() => setIndex(null)} onNavigate={setIndex} />
    </section>
  );
}
