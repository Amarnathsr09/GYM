import { CalendarCheck, Dumbbell, Gauge } from 'lucide-react';
import Reveal from '../../components/ui/Reveal.jsx';
import SectionHeading from '../../components/ui/SectionHeading.jsx';

const STEPS = [
  { icon: CalendarCheck, title: 'Book a consultation', text: 'Tell us your goals, schedule and training history — in person, by phone or on WhatsApp.' },
  { icon: Gauge, title: 'Get assessed', text: 'A coach checks how you move and sets clear, realistic targets for your first 12 weeks.' },
  { icon: Dumbbell, title: 'Start your plan', text: 'Train with a programme built for you, with regular check-ins to keep you progressing.' },
];

export default function ProcessSteps() {
  return (
    <section aria-labelledby="how-it-works" className="section-y bg-graphite">
      <div className="container-x">
        <SectionHeading id="how-it-works" eyebrow="Getting started" title="Three steps to your first session" align="center" />
        <ol className="mt-14 grid gap-5 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 0.1} className="relative rounded-3xl border border-white/8 bg-ink p-8">
              <span className="text-sm font-medium text-mute">Step {i + 1}</span>
              <step.icon aria-hidden="true" className="mt-6 size-8 text-brand" />
              <h3 className="mt-5 font-display text-2xl uppercase">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-mute">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
