import { motion } from 'framer-motion';
import Reveal from '../ui/Reveal.jsx';
import SmartImage from '../ui/SmartImage.jsx';
import SocialLinks from '../ui/SocialLinks.jsx';

/**
 * Trainer profile card. The photo sits in a yellow frame with a diagonal break in the
 * bottom-right corner — the same motif as the A Square logo.
 * Photo above details on phones, side by side from 640px. `compact` hides the biography (Home preview).
 */
export default function TrainerCard({ trainer, index = 0, compact = false }) {
  return (
    <Reveal delay={(index % 4) * 0.08} className="h-full">
      <motion.article
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="group flex h-full flex-col gap-6 rounded-2xl border border-white/8 bg-graphite p-5 transition-colors duration-300 hover:border-brand/40 sm:flex-row sm:items-center sm:gap-7 sm:p-6"
      >
        {/* Framed photo */}
        <div className="relative sm:w-[44%] sm:shrink-0">
          <div className="rounded-md border-[3px] border-brand p-2">
            <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-coal">
              <SmartImage
                src={trainer.image}
                alt={`${trainer.name}, ${trainer.designation} at A Square CrossFit Gym`}
                width="512"
                height="691"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-3 py-1.5 text-xs font-semibold text-brand backdrop-blur">
                {trainer.experience} experience
              </span>
            </div>
          </div>
          {/* the logo's diagonal break in the frame */}
          <span aria-hidden="true" className="absolute -bottom-px right-[15%] h-[8px] w-8 -skew-x-[32deg] bg-graphite" />
        </div>

        {/* Details */}
        <div className="flex flex-1 flex-col">
          <p className="text-sm font-medium text-brand">{trainer.designation}</p>
          <h3 className="mt-1 font-display text-3xl font-medium uppercase leading-none sm:text-4xl">{trainer.name}</h3>
          <div className="mt-5">
            <p className="sr-only">Specialisation:</p>
            <ul className="flex flex-wrap gap-2" aria-label={`${trainer.name}'s specialisations`}>
              {trainer.specialisations.map((item) => (
                <li key={item} className="rounded-full border border-white/10 px-3 py-1 text-xs font-medium text-bone/80">{item}</li>
              ))}
            </ul>
          </div>
          {!compact && <p className="mt-5 leading-relaxed text-mute">{trainer.bio}</p>}
          <SocialLinks links={trainer.socials} owner={trainer.name} className="mt-6" />
        </div>
      </motion.article>
    </Reveal>
  );
}
