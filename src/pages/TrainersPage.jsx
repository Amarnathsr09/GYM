import TrainerCard from '../components/cards/TrainerCard.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import SampleNote from '../components/ui/SampleNote.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import { media } from '../data/media.js';
import { trainers } from '../data/trainers.js';
import usePageMeta from '../hooks/usePageMeta.js';
import CtaBand from '../sections/shared/CtaBand.jsx';

export default function TrainersPage() {
  usePageMeta('Trainers', 'Meet our coaching team — their experience, specialisations and approach.');
  return (
    <>
      <PageHeader crumb="Trainers" title="Meet your coaches" intro="Approachable, experienced and on the floor every day — meet the people who’ll coach you." image={media.headers.trainers} />
      <section aria-labelledby="team" className="section-y">
        <div className="container-x">
          <SectionHeading id="team" eyebrow="The team" title="Coaching that fits you" />
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {trainers.map((trainer, i) => <TrainerCard key={trainer.id} trainer={trainer} index={i} />)}
          </div>
          <SampleNote className="mt-6">Experience, specialisations and bios are sample text — update them in src/data/trainers.js.</SampleNote>
        </div>
      </section>
      <CtaBand title="Book a session with a coach." text="Tell us what you want to achieve and we’ll match you with the right coach for your first session." />
    </>
  );
}
