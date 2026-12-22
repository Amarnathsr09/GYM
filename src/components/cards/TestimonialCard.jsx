import { Quote, Star } from 'lucide-react';
import Reveal from '../ui/Reveal.jsx';

export default function TestimonialCard({ testimonial, index = 0 }) {
  const { quote, name, detail, rating } = testimonial;
  return (
    <Reveal as="figure" delay={index * 0.1} className="flex h-full flex-col rounded-2xl border border-white/8 bg-graphite p-7 md:p-8">
      <Quote aria-hidden="true" className="size-9 text-brand" />
      <div className="mt-5 flex gap-1" role="img" aria-label={`Rated ${rating} out of 5`}>
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} aria-hidden="true" className={`size-4 ${i < rating ? 'fill-brand text-brand' : 'text-white/20'}`} />
        ))}
      </div>
      <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-bone/90">“{quote}”</blockquote>
      <figcaption className="mt-8 flex items-center gap-4 border-t border-white/8 pt-6">
        <span aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-coal font-display text-lg text-brand">
          {name.split(' ').map((part) => part[0]).join('').slice(0, 2)}
        </span>
        <span>
          <span className="block font-semibold">{name}</span>
          <span className="block text-sm text-mute">{detail}</span>
        </span>
      </figcaption>
    </Reveal>
  );
}
