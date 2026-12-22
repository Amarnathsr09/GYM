import TestimonialCard from '../../components/cards/TestimonialCard.jsx';
import SampleNote from '../../components/ui/SampleNote.jsx';
import SectionHeading from '../../components/ui/SectionHeading.jsx';
import { testimonials } from '../../data/testimonials.js';

export default function Testimonials() {
  return (
    <section aria-labelledby="testimonials" className="section-y border-t border-white/8 bg-graphite">
      <div className="container-x">
        <SectionHeading id="testimonials" eyebrow="Member stories" title="In their words" align="center" />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {testimonials.map((item, i) => (
            <TestimonialCard key={item.name} testimonial={item} index={i} />
          ))}
        </div>
        <SampleNote className="mt-6 justify-center">Sample reviews — replace with real member feedback in src/data/testimonials.js.</SampleNote>
      </div>
    </section>
  );
}
