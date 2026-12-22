import TrainerCard from '../../components/cards/TrainerCard.jsx';
import Button from '../../components/ui/Button.jsx';
import Reveal from '../../components/ui/Reveal.jsx';
import SectionHeading from '../../components/ui/SectionHeading.jsx';
import { trainers } from '../../data/trainers.js';

export default function TrainersPreview() {
  return (
    <section aria-labelledby="trainers-preview" className="section-y">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading id="trainers-preview" eyebrow="Your coaches" title="Coached by people who care" intro="Coaches who know your name, your goals and your numbers — and who are on the floor when you train." />
          <Reveal className="shrink-0">
            <Button to="/trainers" variant="outline">Meet the team</Button>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {trainers.map((trainer, i) => (
            <TrainerCard key={trainer.id} trainer={trainer} index={i} compact />
          ))}
        </div>
      </div>
    </section>
  );
}
